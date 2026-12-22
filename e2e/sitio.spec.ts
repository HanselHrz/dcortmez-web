import {test,expect} from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

import {server} from "./serve.mjs"
let origin:string
test.beforeAll(async()=>{
  await new Promise<void>(resolve=>server.listen(0,"127.0.0.1",resolve))
  const address=server.address()
  if(!address || typeof address==="string")throw Error("Puerto no disponible")
  origin="http://127.0.0.1:"+address.port
})
test.afterAll(()=>{server.close();server.closeAllConnections()})

test("navegación, teclado y revisión sin transmisión",async({page})=>{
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
  await page.goto(origin,{waitUntil:"networkidle"})
  await page.keyboard.press("Tab")
  await expect(page.locator(".saltar")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
  const menu=page.getByRole("button",{name:"Abrir menú"})
  const movil=await menu.isVisible()
  const enlaces=page.locator(movil?"dialog nav a":"nav.horizontal a")
  await expect(enlaces).toHaveCount(6)
  for(const link of await enlaces.all()){
    if(movil)await menu.click()
    const hash=await link.getAttribute("href")
    await link.click()
    await expect(page.locator("dialog")).toBeHidden()
    await expect(page.locator(hash!)).toBeInViewport()
  }
  await expect(page.locator("#titulo")).toHaveText("Cotiza tu viaje")
  await page.getByText("Solicitar reserva",{exact:true}).click()
  await expect(page.getByRole("radio",{name:"Reserva"})).toBeChecked()
  const siguiente=page.getByRole("button",{name:"Continuar",exact:true})
  await siguiente.click()
  await expect(page.locator("input[name=Origen]")).toBeFocused()
  for(const [campo,valor] of Object.entries({Origen:"Centro",Destino:"Costa",Fecha:"2099-02-01",Pasajeros:"3"}))
    await page.locator("input[name="+campo+"]").fill(valor)
  await expect(page.locator(".calendario")).toContainText("1")
  await page.locator(".modos label").first().click()
  await expect(page.locator(".recibo")).toBeVisible()
  await expect(page.locator("[name=Destino]")).toHaveValue("Costa")
  await page.locator(".modos label").last().click()
  await expect(page.locator("#titulo")).toHaveText("Solicita tu reserva")
  await expect(page.locator("[name=Fecha]")).toHaveValue("2099-02-01")
  await page.getByLabel("Trayecto").selectOption("ambos")
  await page.getByLabel("Fecha de regreso").fill("2099-01-01")
  await siguiente.click()
  await expect(page.locator("form").getByRole("alert")).toContainText("regreso")
  await page.getByLabel("Fecha de regreso").fill("2099-02-02")
  await siguiente.click()
  await expect(page.locator("input[name=Nombre]")).toBeFocused()
  for(const [campo,valor] of Object.entries({Nombre:"NombrePrivado",Telefono:"98765432",Correo:"persona@example.org"}))
    await page.locator("input[name="+campo+"]").fill(valor)
  await page.getByRole("button",{name:"Revisar reserva"}).click()
  await expect(page.locator(".resumen")).toContainText("2099-02-02")
  await expect(page.locator(".resumen")).toContainText("Solicitud: Reserva")
  await expect(page.locator(".resumen")).toContainText("Pasajeros: 3")
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await page.getByText("Pedir cotización",{exact:true}).click()
  await expect(page.locator(".resumen")).toHaveCount(0)
  await expect(page.getByRole("radio",{name:"Cotización"})).toBeChecked()
  expect(errores).toEqual([])
})
test("accesibilidad automática WCAG A y AA",async({page})=>{
  await page.goto(origin,{waitUntil:"networkidle"})
  const {violations}=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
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
    await page.setViewportSize({width:1100,height:740})
    await expect(panel).toBeHidden()
    await expect(page.locator(".horizontal")).toBeVisible()
    expect((await barra.boundingBox())!.height).toBeLessThan(100)
  }finally{await page.close()}
})
