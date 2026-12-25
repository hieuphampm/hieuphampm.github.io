import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const rootDir = path.resolve(import.meta.dirname, "..")
const distHtmlPath = path.join(rootDir, "dist", "index.html")
const ssrEntryPath = path.join(rootDir, "dist-ssr", "entry-server.js")

const template = fs.readFileSync(distHtmlPath, "utf-8")
const { render } = await import(pathToFileURL(ssrEntryPath).href)
const appHtml = render()

if (!template.includes("<!--app-html-->")) {
  throw new Error("Missing <!--app-html--> placeholder in dist/index.html")
}

const finalHtml = template.replace("<!--app-html-->", appHtml)
fs.writeFileSync(distHtmlPath, finalHtml, "utf-8")
fs.rmSync(path.join(rootDir, "dist-ssr"), { recursive: true, force: true })

console.log(
  `Prerendered dist/index.html successfully (${finalHtml.length} bytes)`
)
