import {test,expect} from "@playwright/test"
import {pathToFileURL} from "node:url"
import {readFile} from "node:fs/promises"

test("demo portátil con descarga privada",async({page})=>{
  const fallos:string[]=[]
  page.on("pageerror",e=>fallos.push(e.message))
  page.on("request",r=>{if(/^https?:/.test(r.url()))fallos.push(r.url())})
  await page.goto(pathToFileURL("vista-local.html").href)
  await expect(page.locator("header img")).toBeVisible({timeout:3000})
  expect(await page.locator("header img").evaluate(img=>(img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await page.getByText("Solicitar reserva",{exact:true}).click()
  for(const [campo,valor] of Object.entries({Nombre:"NombrePrivado",Telefono:"98765432",Correo:"persona@example.org",Origen:"Centro",Destino:"Costa",Fecha:"2099-02-01"}))
    await page.locator("input[name="+campo+"]").fill(valor)
  await page.getByRole("button",{name:"Revisar solicitud"}).click()
  const guardado=page.waitForEvent("download")
  await page.getByText("Guardar resumen del viaje").click()
  const descarga=await guardado
  const texto=await readFile(await descarga.path(),"utf8")
  expect(texto).toContain("Reserva")
  expect(texto).toContain("Costa")
  expect(texto).not.toMatch(/NombrePrivado|98765432|persona@/)
  expect(fallos).toEqual([])
})
