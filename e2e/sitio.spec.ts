import {test,expect,type Page} from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

import {server} from "./serve.mjs"
import {servicios} from "../shared/servicios"
let origin:string
test.beforeAll(async()=>{
  await new Promise<void>(resolve=>server.listen(0,"127.0.0.1",resolve))
  const address=server.address()
  if(!address || typeof address==="string")throw Error("Puerto no disponible")
  origin="http://127.0.0.1:"+address.port
})
test.afterAll(()=>{server.close();server.closeAllConnections()})

// Rechaza cualquier envío o recurso externo: las pruebas no transmiten solicitudes reales.
async function abrir(page:Page){
  const errores:string[]=[]
  page.on("pageerror",e=>errores.push(e.message))
  await page.route("**/*",route=>{
    const r=route.request()
    if(r.method()!=="GET" || new URL(r.url()).origin!==origin){
      errores.push("Solicitud inesperada")
      return route.abort()
    }
    return route.continue()
  })
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.goto(origin,{waitUntil:"networkidle"})
  return errores
}
async function llenar(page:Page,campos:Record<string,string>){
  for(const [campo,valor] of Object.entries(campos))await page.locator("[name="+campo+"]").fill(valor)
}
const viaje={Origen:"Centro",Destino:"Costa",Fecha:"2099-02-01",Pasajeros:"3"}
const contacto={Nombre:"NombrePrivado",Telefono:"98765432",Correo:"persona@example.org"}
const continuar=(page:Page)=>page.getByRole("button",{name:"Continuar",exact:true})
const modo=(page:Page,tipo:string)=>page.locator(".modos label",{hasText:tipo})
const sinDesborde=async(page:Page)=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
async function accesible(page:Page){
  const {violations}=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}

test("navegación y teclado con cabecera fija",async({page})=>{
  const errores=await abrir(page)
  await page.keyboard.press("Tab")
  await expect(page.locator(".saltar")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
  const menu=page.getByRole("button",{name:"Abrir menú"})
  const movil=await menu.isVisible()
  const enlaces=page.locator(movil?"dialog nav a":"nav.horizontal a")
  await expect(enlaces).toHaveCount(7)
  for(const link of await enlaces.all()){
    if(movil)await menu.click()
    const hash=await link.getAttribute("href")
    await link.click()
    await expect(page.locator("dialog")).toBeHidden()
    const titulo=page.locator(hash+" h2").first()
    await expect(titulo).toBeInViewport()
    const barra=(await page.locator("header").boundingBox())!
    expect((await titulo.boundingBox())!.y).toBeGreaterThanOrEqual(barra.y+barra.height)
  }
  await page.locator("footer").getByText("Volver arriba").click()
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(0)
  await sinDesborde(page)
  expect(errores).toEqual([])
})

test("reserva con unidades, equipamiento y destino internacional",async({page})=>{
  const errores=await abrir(page)
  await expect(page.locator("#titulo")).toHaveText("Cotiza tu viaje")
  await page.locator(".hero").getByText("Solicitar reserva").click()
  await expect(page.getByRole("radio",{name:"Reserva"})).toBeChecked()
  await continuar(page).click()
  await expect(page.locator("[name=Origen]")).toBeFocused()
  await page.getByLabel("Tipo de viaje").selectOption("Internacional")
  await expect(page.locator("[name=Destino]")).toHaveAttribute("placeholder","Ciudad y país")
  await llenar(page,viaje)
  await expect(page.locator(".calendario")).toContainText("1")
  await page.getByLabel("Trayecto").selectOption("ambos")
  await page.getByLabel("Fecha de regreso").fill("2099-01-01")
  await continuar(page).click()
  await expect(page.locator("form").getByRole("alert")).toContainText("regreso")
  await page.getByLabel("Fecha de regreso").fill("2099-02-02")
  await continuar(page).click()

  await expect(page.locator("[name=Unidad]").first()).toBeFocused()
  await continuar(page).click()
  await expect(page.locator("form").getByRole("alert")).toContainText("Elige un tipo de unidad")
  await page.locator(".tarjetas label",{hasText:"Bus mediano"}).click()
  await continuar(page).click()
  await expect(page.locator("[name=Unidades]")).toBeFocused()
  await page.locator("[name=Unidades]").fill("2")
  for(const equipo of ["Conexión WiFi","Televisor","Otros requerimientos"])
    await page.locator(".equipo label",{hasText:equipo}).click()
  await continuar(page).click()
  await expect(page.getByLabel("Describe lo que necesitas")).toBeFocused()
  await page.getByLabel("Describe lo que necesitas").fill("Rampa\nde acceso")
  await expect(page.locator(".avance summary")).toContainText("Centro → Costa · 2099-02-01 · 3 pasajeros · Bus mediano × 2")
  await accesible(page)
  await sinDesborde(page)

  await page.getByRole("button",{name:"Volver"}).click()
  await expect(page.locator("[name=Destino]")).toHaveValue("Costa")
  await continuar(page).click()
  await expect(page.getByRole("radio",{name:"Bus mediano"})).toBeChecked()
  await expect(page.getByRole("checkbox",{name:"Televisor"})).toBeChecked()
  await expect(page.locator("[name=Unidades]")).toHaveValue("2")
  await continuar(page).click()
  await expect(page.locator("[name=Nombre]")).toBeFocused()
  await llenar(page,contacto)
  await page.getByRole("button",{name:"Revisar reserva"}).click()
  const resumen=page.locator(".resumen")
  for(const texto of ["Sin confirmar","Solicitud: Reserva","Tipo de viaje: Internacional","Regreso: 2099-02-02","Pasajeros: 3",
    "Tipo de unidad: Bus mediano","Cantidad de unidades: 2","Equipamiento: Conexión WiFi, Televisor, Otros requerimientos",
    "Requerimientos: Rampa de acceso","sujetos a disponibilidad"])
    await expect(resumen).toContainText(texto)
  await accesible(page)
  await sinDesborde(page)
  await page.getByText("Cotizar viaje nacional").click()
  await expect(resumen).toHaveCount(0)
  await expect(page.getByRole("radio",{name:"Cotización"})).toBeChecked()
  await expect(page.getByLabel("Tipo de viaje")).toHaveValue("Nacional")
  expect(errores).toEqual([])
})

test("la cotización es breve y el cambio de modalidad conserva los datos",async({page})=>{
  const errores=await abrir(page)
  await llenar(page,{...viaje,Observaciones:"Equipaje adicional"})
  await continuar(page).click()
  await expect(page.locator("[name=Nombre]")).toBeFocused()
  await llenar(page,contacto)
  await modo(page,"Reserva").click()
  await expect(page.locator("#titulo")).toHaveText("Solicita tu reserva")
  await expect(page.getByLabel("Requerimientos especiales")).toHaveValue("Equipaje adicional")
  await page.locator(".tarjetas label",{hasText:"Necesito asesoría"}).click()
  await continuar(page).click()
  await expect(page.locator("[name=Nombre]")).toHaveValue("NombrePrivado")
  await page.getByRole("button",{name:"Revisar reserva"}).click()
  await expect(page.locator(".resumen")).toContainText("Tipo de unidad: Necesito asesoría")
  await modo(page,"Cotización").click()
  await expect(page.locator(".resumen")).toHaveCount(0)
  await page.getByRole("button",{name:"Revisar cotización"}).click()
  await expect(page.locator(".resumen")).toContainText("Solicitud: Cotización")
  await expect(page.locator(".resumen")).toContainText("Observaciones: Equipaje adicional")
  await expect(page.locator(".resumen")).not.toContainText("unidad")
  expect(errores).toEqual([])
})

test("cada servicio y unidad preselecciona el formulario",async({page})=>{
  await abrir(page)
  for(const s of servicios){
    await page.locator("#servicios").getByRole("link",{name:"Cotizar "+s.titulo}).click()
    await expect(page.locator("[name=Servicio]")).toHaveValue(s.valor)
    await expect(page.getByRole("radio",{name:"Cotización"})).toBeChecked()
  }
  for(const unidad of ["Microbús","Bus grande","Transporte ejecutivo"]){
    await page.locator("#flota").getByRole("link",{name:"Solicitar reserva con "+unidad}).click()
    await expect(page.getByRole("radio",{name:"Reserva"})).toBeChecked()
    await expect(page.locator("[name=Unidad]:checked")).toHaveValue(unidad)
  }
  await page.locator("#flota").getByText("Pedir asesoría").click()
  await expect(page.locator("[name=Unidad]:checked")).toHaveValue("Necesito asesoría")
})

test("contacto, metadatos y contenido sin confirmar",async({page})=>{
  await abrir(page)
  for(const zona of ["#contacto","footer","#empresa","#preguntas","form"])
    await expect(page.locator(zona).locator('a[href="tel:+50495972405"]')).toHaveCount(1)
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0)
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content","noindex, nofollow")
  await expect(page).toHaveTitle(/Transporte de pasajeros en Honduras/)
  await expect(page.locator("h1")).toHaveText("Transporte de pasajeros en Honduras")
  await expect(page.locator("#institucional .pendiente")).toHaveCount(2)
  await expect(page.locator("#institucional .verificado")).toHaveCount(0)
  const niveles=await page.locator("main :is(h1,h2,h3,h4)").evaluateAll(t=>t.map(h=>Number(h.tagName[1])))
  niveles.forEach((n,i)=>expect(n-(niveles[i-1]??0)).toBeLessThanOrEqual(1))
})

test("la oficina muestra el punto y las rutas",async({page})=>{
  await abrir(page)
  const mapa=page.locator("#oficina .mapa"),punto="14.0342333%2C-87.1436532"
  await expect(mapa.getByRole("img",{name:/Mapa de la oficina/})).toBeVisible()
  await expect(page.locator("#oficina").getByRole("link",{name:"Cómo llegar"})).toHaveAttribute("href",new RegExp("google.*destination="+punto))
  await expect(page.locator("#oficina").getByRole("link",{name:"Abrir en Waze"})).toHaveAttribute("href",new RegExp("waze.*ll="+punto))
  await expect(mapa.getByRole("link",{name:"© OpenStreetMap"})).toBeVisible()
  const cortados=await mapa.evaluate(m=>{
    const c=m.getBoundingClientRect()
    return [...m.querySelectorAll("span")].filter(e=>{const r=e.getBoundingClientRect();return r.left<c.left||r.right>c.right||r.top<c.top||r.bottom>c.bottom}).map(e=>e.textContent)
  })
  expect(cortados).toEqual([])
})

test("accesibilidad automática WCAG A y AA",async({page})=>{
  await abrir(page)
  await accesible(page)
})

test("menú lateral táctil, foco y cambio de ancho",async({browser},info)=>{
  const width=Number(info.project.name)
  const page=await browser.newPage({hasTouch:true,viewport:{width,height:740}})
  try{
    await page.goto(origin,{waitUntil:"networkidle"})
    const barra=page.locator("header")
    expect((await barra.boundingBox())!.height).toBeLessThan(100)
    const abrir=page.getByRole("button",{name:"Abrir menú"})
    const panel=page.locator("dialog")
    if(width>=1100){
      await expect(abrir).toBeHidden()
      await expect(page.locator(".horizontal")).toBeVisible()
      return
    }
    await abrir.tap()
    await expect(panel).toBeVisible()
    await expect(page.getByRole("button",{name:"Cerrar menú"})).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(abrir).toBeFocused()
    await abrir.tap()
    await page.getByRole("button",{name:"Cerrar menú"}).tap()
    await expect(panel).toBeHidden()
    await abrir.tap()
    await page.touchscreen.tap(5,300)
    await expect(panel).toBeHidden()
    await abrir.tap()
    await panel.getByText("Reservar").tap()
    await expect(panel).toBeHidden()
    await expect(page.getByRole("radio",{name:"Reserva"})).toBeChecked()
    await expect(page.locator("#titulo")).toBeInViewport()
    await abrir.tap()
    await page.setViewportSize({width:1100,height:740})
    await expect(panel).toBeHidden()
    await expect(page.locator(".horizontal")).toBeVisible()
    expect((await barra.boundingBox())!.height).toBeLessThan(100)
  }finally{await page.close()}
})
