// Pemeriksa luar talian. Semua fail modul dibaca sebagai data.
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const modules = fileURLToPath(new URL("../modules/", import.meta.url));
const official = new Map(["kids", "teens", "uni", "business"].map((id) => ["buma-" + id, id]));
const builderKinds = {
  kids: ["game", "cartoon", "animation", "music", "puzzle", "storybook", "paint", "space", "garden", "puppet"],
  teens: ["poster", "chat", "portfolio", "beat", "film", "fashion", "arcade", "zine", "podcast", "club"],
  uni: ["research", "study", "viva", "citations", "survey", "lab", "fyp", "campus", "revision", "internship"],
  business: ["sales", "pricing", "campaign", "invoice", "stock", "store", "crm", "cashflow", "brief", "booking"],
};
const activities = ["quiz", "cards", "checklist", "budget", "board", "sequence"];
const workspaces = ["learn", ...official.values(), "accounting", "marketing"];
const themes = ["sun", "violet", "ocean", "jade", "rose", "amber"];
const slug = /^[a-z][a-z0-9-]{1,49}$/;
const utf8 = new TextDecoder("utf-8", { fatal: true });

function check(ok, path, reason) {
  if (!ok) throw new Error(path + " — " + reason);
}

function readJson(path, limit = Infinity) {
  const stat = lstatSync(path);
  check(stat.isFile(), path, "fail biasa diperlukan");
  check(stat.size <= limit, path, "melebihi 64 KiB");
  try {
    return JSON.parse(utf8.decode(readFileSync(path)));
  } catch (error) {
    throw new Error(path + " — " + error.message);
  }
}

function object(value, path, fields) {
  check(value && typeof value === "object" && !Array.isArray(value), path, "objek diperlukan");
  if (!fields) return;
  for (const key of fields) check(Object.hasOwn(value, key), path, "medan tiada — " + key);
  for (const key of Object.keys(value)) check(fields.includes(key), path, "medan tidak dikenali — " + key);
}

function list(value, path, min, max) {
  check(Array.isArray(value) && value.length >= min && value.length <= max,
    path, "bilangan entri mestilah " + (min === max ? min : min + "–" + max));
}

function text(value, path, min, max) {
  check(typeof value === "string" && value.trim().length >= min &&
    value.length <= max && !/[<>\0]/.test(value), path,
    "teks biasa diperlukan (" + min + "–" + max + " aksara)");
}

function bilingual(value, path, min, max) {
  object(value, path, ["ms", "en"]);
  for (const key of ["ms", "en"]) text(value[key], path + "." + key, min, max);
}

function checkItem(item, path, activity) {
  const fields = ["text", "detail"];
  if (activity === "quiz") fields.push("choices", "answer");
  if (activity === "budget") fields.push("amount");
  object(item, path, fields);
  bilingual(item.text, path + ".text", 1, 140);
  bilingual(item.detail, path + ".detail", 1, 250);
  if (activity === "quiz") {
    list(item.choices, path + ".choices", 2, 4);
    item.choices.forEach((choice, index) => bilingual(choice, path + ".choices[" + index + "]", 1, 85));
    check(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.choices.length,
      path + ".answer", "indeks jawapan mesti sepadan dengan pilihan dan bermula pada 0");
  }
  if (activity === "budget") {
    check(Number.isInteger(item.amount) && item.amount >= 0 && item.amount <= 1_000_000,
      path + ".amount", "gunakan ringgit penuh antara 0 hingga 1,000,000");
  }
}

function checkBuilders(builders, dir, workspace) {
  const kinds = workspace ? builderKinds[workspace] : Object.values(builderKinds).flat();
  list(builders, dir + ".builders", workspace ? kinds.length : 1, workspace ? kinds.length : 12);
  const seen = new Set();
  for (const [index, builder] of builders.entries()) {
    const path = dir + ".builders[" + index + "]";
    object(builder, path, ["kind", "name", "goal", "prompt", "ideas"]);
    check(kinds.includes(builder.kind) && !seen.has(builder.kind),
      path + ".kind", "jenis projek AI tidak sah untuk modul ini atau berulang");
    seen.add(builder.kind);
    bilingual(builder.name, path + ".name", 2, 55);
    bilingual(builder.goal, path + ".goal", 3, 160);
    bilingual(builder.prompt, path + ".prompt", 30, 500);
    list(builder.ideas, path + ".ideas", 2, 2);
    builder.ideas.forEach((idea, i) => bilingual(idea, path + ".ideas[" + i + "]", 5, 200));
  }
}

function checkWebsites(dir, workspace) {
  const root = join(modules, dir);
  const entries = readJson(join(root, "websites.json"), 64 * 1024);
  list(entries, dir + ".websites", 10, 10);
  const seen = new Set();
  const source = join(root, "makers", "extra", "websites", "index.js");
  check(lstatSync(source).isFile(), source, "sumber laman web tiada");
  for (const [index, entry] of entries.entries()) {
    const path = dir + ".websites[" + index + "]";
    object(entry, path, ["id", "name", "goal"]);
    check(typeof entry.id === "string" && slug.test(entry.id) && entry.id.length <= 48 &&
      entry.id.startsWith(workspace + "-") && !seen.has(entry.id), path, "ID laman web tidak sah atau berulang");
    seen.add(entry.id);
    bilingual(entry.name, path + ".name", 2, 55);
    bilingual(entry.goal, path + ".goal", 3, 155);
    const image = join(root, "gallery", entry.id + ".jpg");
    check(lstatSync(image).isFile() && readFileSync(image).readUInt16BE(0) === 0xffd8, image, "pratonton JPEG diperlukan");
  }
  return seen.size;
}

function checkManifest(dir, ids) {
  const file = join(modules, dir, "buma.json");
  const data = readJson(file, 64 * 1024);
  const workspace = official.get(dir);
  const fields = ["schema", "id", "version", "name", "summary", "workspace", "theme", "templates"];
  if (workspace || data?.builders !== undefined) fields.push("builders");
  object(data, dir, fields);
  check(data.schema === 1, dir, "hanya schema 1 disokong");
  check(typeof data.id === "string" && slug.test(data.id) && dir === data.id,
    dir, "ID modul mesti sah dan sama dengan nama folder");
  check(!ids.has(data.id), dir, "ID modul berulang");
  ids.add(data.id);
  check(typeof data.version === "string" && /^\d+\.\d+\.\d+$/.test(data.version),
    dir + ".version", "gunakan tiga nombor seperti 1.0.0");
  text(data.name, dir + ".name", 2, 54);
  bilingual(data.summary, dir + ".summary", 3, 240);
  check(themes.includes(data.theme), dir, "tema tidak dikenali");
  check(workspaces.includes(data.workspace), dir, "ruang kerja tidak dikenali");
  if (data.builders !== undefined) checkBuilders(data.builders, dir, workspace);
  if (workspace) check(data.workspace === workspace, dir, "ruang kerja mesti " + workspace);
  list(data.templates, dir + ".templates", workspace ? 10 : 1, 20);
  const templates = new Set();
  for (const [index, template] of data.templates.entries()) {
    const path = dir + ".templates[" + index + "]";
    const fields = ["id", "name", "goal", "activity", "items"];
    if (workspace || template?.prompt !== undefined) fields.push("prompt");
    object(template, path, fields);
    if (Object.hasOwn(template, "prompt")) bilingual(template.prompt, path + ".prompt", 30, 420);
    check(typeof template.id === "string" && slug.test(template.id) && !templates.has(template.id),
      path + ".id", "ID templat tidak sah atau berulang");
    templates.add(template.id);
    bilingual(template.name, path + ".name", 2, 65);
    bilingual(template.goal, path + ".goal", 3, 220);
    check(activities.includes(template.activity), path, "jenis aktiviti tidak dikenali");
    list(template.items, path + ".items", 2, 12);
    template.items.forEach((item, i) => checkItem(item, path + ".items[" + i + "]", template.activity));
  }
  return { templates: templates.size, builders: data.builders?.length ?? 0, websites: workspace ? checkWebsites(dir, workspace) : 0 };
}

// Bandingkan senarai fail dan kandungan asal, termasuk subfolder.
function sourceFiles(root, prefix = "", files = new Map()) {
  const dir = join(root, prefix);
  check(lstatSync(dir).isDirectory(), dir, "folder papan pemuka diperlukan");
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    const key = join(prefix, entry.name);
    if (entry.isDirectory()) sourceFiles(root, key, files);
    else {
      check(entry.isFile(), join(root, key), "fail biasa diperlukan");
      files.set(key, readFileSync(join(root, key)));
    }
  }
  return files;
}

function checkStudio(client) {
  const en = readJson(join(client, "locales", "en.json"));
  const ms = readJson(join(client, "locales", "ms.json"));
  for (const [id, workspace] of official) {
    const dir = join(modules, id);
    const makerSourceRoot = resolve(client, "..", "shared", "makers");
    const expected = new Map([
      ["primary.js", readFileSync(join(makerSourceRoot, workspace + ".js"))],
      ["styles.js", readFileSync(join(makerSourceRoot, "styles.js"))],
      ["render.js", readFileSync(join(makerSourceRoot, "render.js"))],
    ]);
    for (const [path, bytes] of sourceFiles(join(makerSourceRoot, workspace))) expected.set("extra/" + path, bytes);
    const actual = sourceFiles(join(dir, "makers"));
    check(actual.size === expected.size + 1 && actual.has("index.js"), id, "senarai sumber tidak sepadan");
    for (const [path, bytes] of expected) check(actual.get(path)?.equals(bytes), id + "/makers/" + path, "sumber berbeza daripada Studio");
    const sites = readJson(join(dir, "websites.json"));
    for (const kind of [...builderKinds[workspace], ...sites.map((site) => site.id)]) {
      const jpg = readFileSync(join(dir, "gallery", kind + ".jpg"));
      check(jpg.equals(readFileSync(resolve(client, "..", "public", "makers", kind + "-ms.jpg"))), id, "pratonton berbeza daripada Studio");
    }
    const dashboard = sourceFiles(join(dir, "dashboard"));
    const source = sourceFiles(join(client, "modules", workspace));
    check(source.size > 0, id, "sumber papan pemuka kosong");
    const labels = readJson(join(dir, "labels.json"));
    object(labels, id + "/labels.json");
    check(Object.keys(labels).length, id, "senarai terjemahan kosong");
    for (const file of new Set([...source.keys(), ...dashboard.keys()])) {
      const name = join(id, "dashboard", file);
      check(source.has(file), name, "fail tambahan yang tiada dalam Studio");
      check(dashboard.has(file), name, "salinan fail Studio tiada");
      check(source.get(file).equals(dashboard.get(file)), name, "kandungan berbeza daripada Studio");
      // Kesan label literal yang tertinggal semasa menyalin terjemahan.
      if (/\.[jt]sx?$/.test(file)) {
        for (const match of source.get(file).toString().matchAll(/\bt\(\s*("(?:[^"\\]|\\.)*")\s*\)/g)) {
          const key = JSON.parse(match[1]);
          check(Object.hasOwn(labels, key), name, "label tiada dalam labels.json — " + key);
        }
      }
    }
    for (const [key, value] of Object.entries(labels)) {
      const name = id + "/labels.json — " + key;
      check(key.trim() && typeof value === "string" && value.trim(), name, "terjemahan kosong");
      check(en[key] === key, name, "kunci berbeza atau tiada dalam en.json");
      check(ms[key] === value, name, "terjemahan berbeza atau tiada dalam ms.json");
    }
  }
}

function main() {
  const ids = new Set();
  let templates = 0, builders = 0, websites = 0;
  for (const entry of readdirSync(modules, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    check(entry.isDirectory(), entry.name, "setiap entri modules/ mesti berupa folder modul");
    const counts = checkManifest(entry.name, ids);
    templates += counts.templates;
    builders += counts.builders;
    websites += counts.websites;
  }
  for (const id of official.keys()) check(ids.has(id), id, "folder modul rasmi tiada");
  if (process.env.STUDIO_PATH) {
    checkStudio(resolve(process.env.STUDIO_PATH, "studio", "client"));
    console.log("Kod papan pemuka dan terjemahan sepadan dengan Studio.");
  }
  console.log("Lulus — " + ids.size + " modul, " + builders + " projek AI, " +
    templates + " aktiviti dan " + websites + " templat laman web dalam bahasa Melayu dan Inggeris.");
}

try {
  main();
} catch (error) {
  console.error("Semakan gagal — " + error.message);
  process.exitCode = 1;
}
