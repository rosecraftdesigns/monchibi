import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Monchibis application shell and finished metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Monchibis — Mosslight Hollow<\/title>/i);
  assert.match(html, /Opening the path to Mosslight Hollow/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/i);
});

test("ships all fifteen families with four transparent PNG forms", async () => {
  const names = [
    "cindlet",
    "bravember",
    "ripplet",
    "aqualume",
    "spriggle",
    "verdantler",
    "zephyroo",
    "galeglider",
    "glimbolt",
    "voltara",
    "solpup",
    "sunmane",
    "flickaroo",
    "hearthopper",
    "dewfin",
    "mooncurrent",
    "puddlepip",
    "rainripple",
    "acornib",
    "oakindle",
    "petaloo",
    "bloomelope",
    "whifflet",
    "skyswoop",
    "kitelin",
    "cirrusail",
    "zippit",
    "lumifang",
    "blinkbug",
    "radiantle",
    "pyroclaw", "solferno",
    "tiderune", "ocealume",
    "thornhart", "elderbloom",
    "tempestail", "aetherwing",
    "stormlynx", "aurorion",
    "dayroar", "helioleon",
    "emberstride", "furnacrown",
    "tidesong", "celestide",
    "cloudpaddle", "monsooncrest",
    "oakwarden", "worldbough",
    "rosethicket", "floracrown",
    "cloudtalon", "heavencrest",
    "stratosylph", "aetherveil",
    "thundercoil", "voltitan",
    "luxantler", "starcarapace",
  ];

  for (const name of names) {
    const image = await readFile(new URL(`../public/creatures/${name}.png`, import.meta.url));
    assert.equal(image.subarray(1, 4).toString("ascii"), "PNG", `${name} is a PNG`);
    assert.equal(image[25], 6, `${name} uses RGBA color type with alpha`);
    assert.ok(image.length > 100_000, `${name} is a substantive character asset`);
  }
});

test("ships all fifteen fusion families with four transparent PNG forms", async () => {
  const names = [
    "embercub", "pyreling", "infernohart", "solvulcan",
    "steambit", "mistfin", "geysermane", "tempestherm",
    "ashsprout", "cinderbloom", "wildfirehart", "worldflame",
    "sootwing", "flareglide", "phoenixail", "sunstorm",
    "sparkoal", "arcinder", "thunderflare", "voltalion",
    "droplet", "rivulet", "abyssalume", "leviatide",
    "mossdrop", "reedfin", "marshwarden", "verdantide",
    "mistril", "cloudfin", "monsoonveil", "skysea",
    "glimmer", "currentkit", "stormsurge", "auroraflow",
    "seedkin", "briarling", "grovehorn", "gaiaheart",
    "leaflet", "wisproot", "canopywing", "sylvanstorm",
    "budspark", "voltavine", "thunderbloom", "worldlight",
    "pufflet", "cirrukit", "skywarden", "aethercrest",
    "flickerwing", "boltbreeze", "tempestlynx", "heavenvolt",
    "glintbit", "arclume", "radiantcoil", "starstorm",
  ];
  assert.equal(names.length, 60);
  for (const name of names) {
    const image = await readFile(new URL(`../public/fusions/${name}.png`, import.meta.url));
    assert.equal(image.subarray(1, 4).toString("ascii"), "PNG", `${name} is a PNG`);
    assert.equal(image[25], 6, `${name} uses RGBA color type with alpha`);
    assert.ok(image.length > 150_000, `${name} is a substantive character asset`);
  }
});

test("ships the HyperFrames cartoon opening and an accessible pre-game player", async () => {
  const movie = await readFile(new URL("../public/video/monchibis-opening.mp4", import.meta.url));
  const poster = await readFile(new URL("../public/video/monchibis-opening-poster.png", import.meta.url));
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  assert.equal(movie.subarray(4, 8).toString("ascii"), "ftyp");
  assert.ok(movie.length > 5_000_000, "opening movie is a substantive high-quality web render");
  assert.equal(poster.subarray(1, 4).toString("ascii"), "PNG");
  assert.match(source, /\/video\/monchibis-opening\.mp4/);
  assert.match(source, /autoPlay/);
  assert.match(source, /playsInline/);
  assert.match(source, /Skip opening/);
  assert.match(source, /Turn sound on/);
  assert.match(source, /Replay opening/);
  assert.match(source, /onEnded=\{onFinish\}/);
});

test("ships responsive illustrated Mosslight battle environments", async () => {
  const wide = await readFile(new URL("../public/backgrounds/mosswood-clearing-wide.webp", import.meta.url));
  const mobile = await readFile(new URL("../public/backgrounds/mosswood-clearing-mobile.webp", import.meta.url));
  const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  for (const [name, asset] of [["wide", wide], ["mobile", mobile]]) {
    assert.equal(asset.subarray(0, 4).toString("ascii"), "RIFF", `${name} background is a WebP container`);
    assert.equal(asset.subarray(8, 12).toString("ascii"), "WEBP", `${name} background is WebP`);
    assert.ok(asset.length > 350_000, `${name} background retains substantive illustration detail`);
  }
  assert.match(styles, /mosswood-clearing-wide\.webp/);
  assert.match(styles, /mosswood-clearing-mobile\.webp/);
});

test("source exposes the complete beginner game loop", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /Choose two companions/);
  assert.match(source, /The battle runs automatically/);
  assert.match(source, /Faster battle · \+2 Trainer XP/);
  assert.match(source, /Evolve at levels 3, 6, and 10/);
  assert.match(source, /Invite a new Monchibi/);
  assert.match(source, /Work, then wander/);
  assert.match(source, /Start focus/);
  assert.match(source, /Focus complete/);
  assert.match(source, /window\.localStorage/);
  assert.match(source, /good stopping point/i);
  assert.match(source, /Starroot Fusion Sanctuary/);
  assert.match(source, /Field Guide/);
  assert.match(source, /120 forms/);
  assert.match(source, /A home that grows with every bond/);
});
