import * as primary from "./primary.js";
import { renderStarter } from "./render.js";
import { extraSource } from "./extra/index.js";

export function source(kind, lang) {
  if (Object.hasOwn(primary, kind)) return renderStarter(primary, kind, lang);
  const result = extraSource(kind, lang);
  if (!result) throw new RangeError("Unknown project");
  return result;
}
