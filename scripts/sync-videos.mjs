// SPDX-License-Identifier: AGPL-3.0-or-later
// Saves YouTube's current thumbnail for every video in
// src/data/videos.json as src/assets/videos/<id>.jpg. Run it after
// adding a video or swapping a thumbnail on YouTube, then commit.
import { readFile, writeFile, rm } from 'node:fs/promises';

const videos = JSON.parse(await readFile(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
let failed = false;
for (const { id } of videos) {
  let res;
  for (const name of ['maxresdefault', 'hqdefault']) {
    res = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`);
    if (res.ok) break;
  }
  if (!res?.ok) {
    console.error(`${id}: could not fetch a thumbnail (${res?.status})`);
    failed = true;
    continue;
  }
  await writeFile(new URL(`../src/assets/videos/${id}.jpg`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  await rm(new URL(`../src/assets/videos/${id}.webp`, import.meta.url), { force: true });
  console.log(`${id}: saved`);
}
if (failed) process.exit(1);
