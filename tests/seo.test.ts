import {test} from "node:test"
import assert from "node:assert/strict"
import {sitio} from "../shared/seo.ts"
test("indexación exclusivamente explícita",()=>{
  assert.equal(sitio("https://example.org"),null)
  assert.equal(sitio("https://example.org/","true"),"https://example.org")
  for(const url of [undefined,"http://example.org","https://example.org/?x=1","https://user@example.org","https://example.org/blog"])
    assert.throws(()=>sitio(url,"true"))
})
