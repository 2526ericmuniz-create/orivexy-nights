// Tras `next build` (output: "export"), Next 16 escribe los ficheros de precarga por segmentos en carpetas
// (p. ej. explorar/__next.explorar/__PAGE__.txt), pero el cliente los pide con el nombre unido por puntos
// (explorar/__next.explorar.__PAGE__.txt). En un hosting estático como GitHub Pages eso da 404.
// Este script crea además la copia con el nombre "aplanado".
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "out");
let copies = 0;

function filesUnder(dir, prefix = []) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(p, [...prefix, entry.name]));
    else out.push({ file: p, parts: [...prefix, entry.name] });
  }
  return out;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const p = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const { file, parts } of filesUnder(p)) {
        const target = path.join(dir, `${entry.name}.${parts.join(".")}`);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(file, target);
          copies++;
        }
      }
    } else {
      walk(p);
    }
  }
}

walk(root);
// GitHub Pages: no procesar con Jekyll (las carpetas que empiezan por "_" deben servirse tal cual)
fs.writeFileSync(path.join(root, ".nojekyll"), "");
console.log(`flatten-segments: ${copies} ficheros creados`);
