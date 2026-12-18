import {defineConfig} from "@playwright/test"
export default defineConfig({
  testDir:"e2e",workers:1,timeout:45000,
  use:{channel:process.env.CI?"chromium":"chrome",locale:"es-HN"},
  projects:[320,390,768,1440].map(width=>({name:String(width),use:{viewport:{width,height:900}}}))
})
