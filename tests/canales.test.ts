import {test} from "node:test"
import assert from "node:assert/strict"
import {numero,facebook,correo} from "../app/canales.ts"

test("sin datos no se publican canales",()=>{
  assert.deepEqual([numero(),facebook(),correo()],[undefined,undefined,undefined])
})
test("normaliza teléfonos y descarta enlaces inyectados",()=>{
  assert.equal(numero("+504 1234-5678"),"50412345678")
  assert.equal(numero("tel:12345678"),undefined)
  assert.equal(numero("123"),undefined)
})
test("Facebook conserva la página y elimina rastreo",()=>{
  assert.equal(facebook("https://facebook.com/ejemplo?ref=abc"),"https://www.facebook.com/ejemplo")
  assert.equal(facebook("https://www.facebook.com/profile.php?id=123"),"https://www.facebook.com/profile.php?id=123")
})
test("descarta dominios similares y redirecciones",()=>{
  for(const url of ["https://facebook.com.example.org/a","https://facebook.com/l.php?u=test","javascript:alert(1)","https://facebook.com/"])assert.equal(facebook(url),undefined)
})
test("el enlace de correo no admite parámetros",()=>{
  assert.equal(correo("viajes@example.com"),"viajes@example.com")
  assert.equal(correo("viajes@example.com?bcc=otro@example.com"),undefined)
})
