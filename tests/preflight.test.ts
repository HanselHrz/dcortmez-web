import {test} from "node:test"
import assert from "node:assert/strict"
import {revisar} from "../preflight.ts"
test("publicación incompleta o dominio de prueba",()=>{
  assert.deepEqual(revisar({}),["SITE_URL","NEXT_PUBLIC_TURNSTILE_SITE_KEY"])
  assert.deepEqual(revisar({SITE_URL:"https://example.org",NEXT_PUBLIC_TURNSTILE_SITE_KEY:"clave"}),["SITE_URL"])
})
test("valida canales configurados y permite omitir los opcionales",()=>{
  const env={SITE_URL:"https://viajes.tld",NEXT_PUBLIC_TURNSTILE_SITE_KEY:"clave"}
  assert.deepEqual(revisar(env),[])
  assert.deepEqual(revisar({...env,CONTACTO_CORREO:"error",GA4_ID:"123"}),["CONTACTO_CORREO","GA4_ID"])
})
