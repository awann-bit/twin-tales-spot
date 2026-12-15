// Twin Tales: Spot the Difference — entrypoint for the make.fun grader.
//
// When the grader runs this file, it expects three things to appear in the
// output folder: the playable game under game/, the cover screenshots under
// screenshots/, and a dossier.json describing both. This script assembles
// exactly that from the folders sitting next to it in the repository, so
// what gets judged is byte-for-byte what lives in the repo.
//
// Locally you can try it with:
//   MAKEFUN_OUTPUT_DIR=/tmp/twin-out node main.ts

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

// The folder this file lives in, regardless of where node was launched from.
// game/ and screenshots/ are expected to be its neighbours.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader points MAKEFUN_OUTPUT_DIR at a fresh folder; when it is not
// set we fall back to the conventional /output mount.
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Make sure the destination exists before copying anything into it.
// recursive: true means nested paths are created and an existing folder
// is left alone rather than treated as an error.
mkdirSync(outputFolder, { recursive: true });

// Copy the two payload folders across, preserving their internal layout.
// cpSync with recursive handles the nested files inside game/ for us.
for (const folderName of ["game", "screenshots"]) {
  const sourcePath = join(repoRoot, folderName);
  const destinationPath = join(outputFolder, folderName);
  cpSync(sourcePath, destinationPath, { recursive: true });
}

// Now describe what we just shipped. buildDossier reads game/ and
// screenshots/ back out of the output folder and returns the dossier as
// canonical JSON bytes; the caps below are the bounty's limits, passed
// along so this script fails loudly here instead of at grading time if
// the entry ever grows past them.
const dossierBytes = buildDossier(outputFolder, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

// Drop the dossier next to the folders it describes.
writeFileSync(join(outputFolder, "dossier.json"), dossierBytes);

// A friendly sign-off so a human running this by hand knows it worked.
console.log(`Twin Tales is ready: game, screenshots and dossier.json written to ${outputFolder}.`);
