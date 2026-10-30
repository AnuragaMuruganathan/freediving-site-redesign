// Downloads the original Freediving Amed assets from the Wix CDN into assets-src/images
// (git-ignored; scripts/optimize-images.mjs builds the deployed copies in public/img).
// Photos are capped at 2400px on the long edge; PNG/WebP brand files are kept original.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "assets-src", "images");
const CDN = "https://static.wixstatic.com/media/";

const assets = [
  // brand
  ["brand", "logo-hero.png", "5612eb_bb93359bfc4c41b0920531411509d7a3~mv2.png"],
  ["brand", "logo.png", "5612eb_636779a977b94d3e9a4620bf10d0cc26~mv2.png"],
  ["brand", "logo-reverse.png", "61b19d_581f2e6405b2453fa41eed6541251abc~mv2.png"],
  ["brand", "map.png", "5612eb_930be56205094dcaa8bbc2c2cca27c19~mv2.png"],
  // feature icons
  ["icons", "experience.png", "5612eb_e8fc713b787a4a769efe6b4994ac0310~mv2.png"],
  ["icons", "beachfront.png", "5612eb_464b8c9087804f9997c8c92e7f130d07~mv2.png"],
  ["icons", "small-groups.png", "5612eb_26e845ae5fc64bbd87fab791d09f7b3d~mv2.png"],
  ["icons", "video.png", "5612eb_4e3dbc8dce2b46a2b0ab24d704b81c93~mv2.png"],
  ["icons", "safety.png", "5612eb_6382a76c81024ce8b94060c9e1537cf6~mv2.png"],
  ["icons", "equipment.png", "5612eb_c6a593f80a1f440aba3cef55cc0c659a~mv2.png"],
  ["icons", "best-spot.png", "5612eb_278d6fa722d94e7db15425762b3eccad~mv2.png"],
  ["icons", "chill-vibes.png", "5612eb_6605d7c2c66b4a9ba7acc8de55de436c~mv2.png"],
  // partners & socials
  ["partners", "molchanovs.webp", "5612eb_98a1ee6a2e8c4319b216368a42a248e8~mv2.webp"],
  ["partners", "aida.png", "5612eb_a2a085ddd91747a885ae6bdee7be19e2~mv2.png"],
  // courses
  ["courses", "wave-1.jpg", "5612eb_186cc94481b14badbe49eac549e79cd3~mv2.jpg"],
  ["courses", "wave-1-alt.jpg", "5612eb_c810fb87aea64335ab35c83f4063f8fd~mv2.jpg"],
  ["courses", "wave-2.jpg", "5612eb_61c85fef7a324ecf894fd286c710274c~mv2.jpg"],
  ["courses", "wave-3.jpg", "5612eb_b2c4a1367bc34c67a1486655c831d481~mv2.jpg"],
  ["courses", "wave-3-alt.jpg", "5612eb_a87779918a954449b44ebfd625e8e6c5~mv2.jpg"],
  ["courses", "master.jpg", "5612eb_b6986f7240d54ee9b4990b4c7f7116c8~mv2.jpg"],
  ["courses", "spearfishing.jpg", "5612eb_17b6fc7bb1ba4fe08b38cb63eab75ec0~mv2.jpg"],
  ["courses", "instructor.jpg", "5612eb_aedb794df6d1455198d09b9ace23a536~mv2.jpg"],
  ["courses", "instructor-alt.jpg", "5612eb_d21965b99ba2407f9e552b43837e0c71~mv2.jpg"],
  ["courses", "surf-survival.jpg", "5612eb_358a14c8e7684651bbd69443520a5a17~mv2.jpg"],
  ["courses", "manta.jpg", "61b19d_406f52c9d0be458ea6a98614ae58f915~mv2.jpg"],
  // gallery ("Our School")
  ["gallery", "01-yoga-class.jpg", "5612eb_06a016bff4144d08828bf5cdb5bcfa09~mv2.jpg"],
  ["gallery", "02-friends-by-sea.jpg", "155195_a374680201854795b71b1a4073f3ace6~mv2.jpeg"],
  ["gallery", "03-reef-freediver.jpg", "5612eb_6c8d632f11a14dedbaf383328e44fc13~mv2.jpg"],
  ["gallery", "04-buoy-agung.jpg", "5612eb_feecc7c63258461c980ac11e79c1b9b8~mv2.jpg"],
  ["gallery", "05-yoga-shala-beach.jpg", "61b19d_4f0fbe201a794e0f8b2babea161ec91c~mv2.jpeg"],
  ["gallery", "06-buoys-aerial.jpg", "5612eb_a099cfec90544baf888748e170c01b4d~mv2.jpeg"],
  ["gallery", "07-underwater-dance.jpg", "5612eb_ceaadd8bf9e543908257b88efe3ed700~mv2.jpg"],
  ["gallery", "08-yoga-puppy.jpg", "5612eb_e4570084b1314e4cb5c1f65206e2718d~mv2.jpg"],
  ["gallery", "09-balinese-sculpture.jpg", "5612eb_1d37f1c3734543c6a6c96387d2144aac~mv2.jpg"],
  ["gallery", "10-facilities.jpg", "61b19d_7a28d751363c489584676f6e2f6a5ec8~mv2.jpeg"],
  ["gallery", "11-ocean.jpg", "5612eb_9727ba3f0d204b5b8ebf689ae903c161~mv2.jpg"],
  ["gallery", "12-facilities.jpg", "61b19d_1f6abb834b694df9978f6b668a9270f8~mv2.jpeg"],
  ["gallery", "13-bubble-ring.jpg", "5612eb_331eed4cc0a649c4937b96a4e4c286b5~mv2.jpg"],
  ["gallery", "14-center-doors.jpg", "61b19d_87a3b7b471cf4e9db444c75282126fe8~mv2.jpeg"],
  ["gallery", "15-split-mask.jpg", "5612eb_511ea77e833745b79d3efc9e52ede47c~mv2.jpg"],
  ["gallery", "16-seahorse-sculptures.jpg", "61b19d_84deca7ef6d5492c91f3d2c210d9903a~mv2.jpeg"],
  ["gallery", "17-restaurant.jpg", "155195_0d87feb17a3c47b986483a9288f6ff21~mv2.jpg"],
  ["gallery", "18-beach-buoy.jpg", "5612eb_34f69037787046a9a897ec32eda719bb~mv2.jpeg"],
  ["gallery", "19-school.jpg", "5612eb_2b6509abf90843e181f2d582d7e5ef79~mv2.jpg"],
  ["gallery", "20-session.jpg", "5612eb_63f7b8fc2c7a435a944bbc60933791fa~mv2.jpg"],
  ["gallery", "21-yoga-shala.jpg", "61b19d_9677b9c714e14893a1a1e2a65d2ca93d~mv2.jpeg"],
  ["gallery", "22-pier-sunset.jpg", "155195_2e34708997654a03bdc5add0a1462f84~mv2.jpeg"],
  ["gallery", "23-class-underwater.jpg", "155195_a6cee7a3a9c8419e8e176125c5c8f551~mv2.jpeg"],
  ["gallery", "24-vortex.jpg", "155195_c59ebf2c5f3d4afe98fad56191dfd102~mv2.jpg"],
  ["gallery", "25-boat.jpg", "5612eb_c83f50fdec9647cc8156ac8d923e7666~mv2.jpg"],
  // facilities
  ["facilities", "beachfront.jpg", "61b19d_d93d4fd7d62147f5b91561028e1a38b4~mv2.jpg"],
  ["facilities", "restaurant.jpg", "5612eb_d6b25392a4914080b149a4bdbeea540c~mv2.jpg"],
  ["facilities", "rooftop.jpg", "61b19d_ab56a8a59528488298641c036047d60a~mv2.jpeg"],
  ["facilities", "workshop.jpg", "61b19d_867016331bee4b658455e37e6a69460f~mv2.jpeg"],
  ["facilities", "group.jpg", "155195_09020d7eb7d74cb3b011cf1b183ed08d~mv2.jpg"],
  ["facilities", "lifestyle.png", "61b19d_f95b4407d3c649018e85690d5e20dc8c~mv2.png"],
  // blog thumbnails
  ["blog", "pranayama.jpg", "5612eb_8d89267ddd7e4959927c43e65b664633~mv2.jpg"],
  ["blog", "yoga-amed.jpg", "5612eb_d92ff08229124283b9b08d01074358c6~mv2.jpg"],
  ["blog", "balinese-culture.jpg", "11062b_2fe92d5ea94b43e5933d24ceb2e26188~mv2.jpg"],
  ["blog", "renovations.jpg", "5612eb_954592da385f49339e1b073c8940c637~mv2.jpeg"],
];

function urlFor(id, name) {
  const isPhoto = /\.(jpe?g)$/i.test(id);
  if (!isPhoto) return CDN + id;
  return `${CDN}${id}/v1/fit/w_2400,h_2400,q_90/${encodeURIComponent(name)}`;
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

let ok = 0;
const failed = [];
for (const [dir, name, id] of assets) {
  const out = path.join(ROOT, dir, name);
  if (await exists(out)) {
    ok++;
    continue;
  }
  await mkdir(path.dirname(out), { recursive: true });
  try {
    const res = await fetch(urlFor(id, name), { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`✓ ${dir}/${name}`);
  } catch (err) {
    failed.push(`${dir}/${name} (${err.message})`);
  }
}

console.log(`\n${ok}/${assets.length} assets ready.`);
if (failed.length) {
  console.error("Failed:\n" + failed.join("\n"));
  process.exitCode = 1;
}
