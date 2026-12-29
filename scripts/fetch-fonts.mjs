// Chillax's ITF Free Font License allows self-hosting but forbids redistribution through a
// repository, and this repo is public. The files stay gitignored and are fetched on install, and
// again before each build: Vercel skips postinstall when it restores node_modules from its cache.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const CDN = "https://cdn.fontshare.com/wf";
const DIR = new URL("../public/fonts/chillax/", import.meta.url);
const FILES = {
  "Chillax-Medium.woff2":
    "XASL35KKT35X3ACCBCOQKKABSR6AT3FX/6MU5BWUUPHCFUHM2F3E3QPQGKXCVBUOO/WZY5PMNTII6NKOB2TTIAX7QVAWMSY2DQ.woff2",
  "Chillax-Semibold.woff2":
    "2T24MWUOKZU65SZJ33GPRGNOKE4KPOBX/T6LIXZJIPB23UDPMTIKURYWSZLXZBJ3A/THF5L6EHVL4N4NNE3GYDZNZSHABL5CH5.woff2",
};

mkdirSync(DIR, { recursive: true });

for (const [name, path] of Object.entries(FILES)) {
  const target = new URL(name, DIR);
  if (existsSync(target)) continue;

  const response = await fetch(`${CDN}/${path}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!response.ok || bytes.toString("latin1", 0, 4) !== "wOF2") {
    throw new Error(`Could not download ${name} from Fontshare (HTTP ${response.status}).`);
  }
  writeFileSync(target, bytes);
}
