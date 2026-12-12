import { writeFile, mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// This developer command runs reviewed local source. Studio itself imports
// only buma.json from GitHub. A fresh directory avoids overwriting work.
const [pack, kind, lang, out] = process.argv.slice(2);
if (!["kids","teens","uni","business"].includes(pack) || !["ms","en"].includes(lang) || !out)
 throw Error("Usage: node tools/export.mjs kids game ms ./my-kite");
const folder = new URL("../modules/buma-"+pack+"/",import.meta.url);
const manifest = JSON.parse(await readFile(new URL("buma.json",folder),"utf8"));
if(!manifest.builders.some(entry=>entry.kind===kind))
 throw Error("Choose a project kind listed in this module.");
const { source } = await import(new URL("makers/index.js",folder));
const {html,css,script} = source(kind,lang);
const target=resolve(out);
await mkdir(target);
for(const [name,content] of Object.entries({"index.html":html,"styles.css":css,"app.js":script}))
 await writeFile(resolve(target,name),content,{flag:"wx"});
console.log(pathToFileURL(resolve(target,"index.html")).href);
