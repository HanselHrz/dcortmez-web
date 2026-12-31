import {defineConfig} from "@playwright/test"
export default defineConfig({
  testDir:"e2e",fullyParallel:true,workers:process.env.CI?2:4,timeout:45000,
  use:{channel:process.env.CI?"chromium":"chrome",locale:"es-HN"},
  projects:[320,390,768,1024,1440,1920].map(width=>({name:String(width),use:{viewport:{width,height:900}}}))
})
