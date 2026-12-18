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
  for(const link of await page.locator("nav a").all()){
    const hash=await link.getAttribute("href")
    await link.click()
    await expect(page.locator(hash!)).toBeInViewport()
  }
  await page.getByText("Solicitar reserva",{exact:true}).click()
  await expect(page.getByRole("radio",{name:"Reserva"})).toBeChecked()
  const revisar=page.getByRole("button",{name:"Revisar solicitud"})
  await revisar.click()
  await expect(page.locator("input[name=Nombre]")).toBeFocused()
  for(const [name,value] of Object.entries({Nombre:"Prueba",Telefono:"12345678",Correo:"test@example.org",Origen:"Comayagua",Destino:"Tegucigalpa",Fecha:"2099-05-01",Pasajeros:"3"}))
    await page.locator("input[name="+name+"]").fill(value)
  await revisar.click()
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
