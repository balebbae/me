// Every photo in this folder. Converted from the camera/phone originals: WebP, q80, ≤2048px, sRGB, metadata stripped
// (what the Photos page shows was read from the originals' EXIF first, below).
// - Default export: the hero's wooden frame. The portrait first (the frame opens on it), then oldest first, then the
//   undated otter painting.
// - `photography` (files prefixed p): plays on the camera while Photos is open. Oldest first.
// - `library`: the same p photos with their details, oldest first (the Photos page).
import type { StaticImageData } from "next/image";
import f20260430232635 from "./2026-04-30-232635.webp";
import f20250520061325 from "./2025-05-20-061325.webp";
import f20250520222703 from "./2025-05-20-222703.webp";
import f20250523201128 from "./2025-05-23-201128.webp";
import f20251127185544 from "./2025-11-27-185544.webp";
import f20261115103505 from "./2026-11-15-103505.webp";
import f20261115103823 from "./2026-11-15-103823.webp";
import otterPainting from "./otter-painting.webp";
import p20250520121355 from "./p2025-05-20-121355.webp";
import p20250520123215 from "./p2025-05-20-123215.webp";
import p20250520130535 from "./p2025-05-20-130535.webp";
import p20250520173026 from "./p2025-05-20-173026.webp";
import p20250521124629 from "./p2025-05-21-124629.webp";
import p20250521161240 from "./p2025-05-21-161240.webp";
import p20250521161349 from "./p2025-05-21-161349.webp";
import p20250521161442 from "./p2025-05-21-161442.webp";
import p20250521172735 from "./p2025-05-21-172735.webp";
import p20250521172744 from "./p2025-05-21-172744.webp";
import p20250521181530 from "./p2025-05-21-181530.webp";
import p20250521200053 from "./p2025-05-21-200053.webp";
import p20250522163106 from "./p2025-05-22-163106.webp";
import p20250522195704 from "./p2025-05-22-195704.webp";
import p20250522200044 from "./p2025-05-22-200044.webp";
import p20250522200536 from "./p2025-05-22-200536.webp";
import p20250522213045 from "./p2025-05-22-213045.webp";
import p20250523165803 from "./p2025-05-23-165803.webp";
import p20250523185928 from "./p2025-05-23-185928.webp";
import p20250523191208 from "./p2025-05-23-191208.webp";
import p20250523201408 from "./p2025-05-23-201408.webp";
import p20250523203622 from "./p2025-05-23-203622.webp";
import p20250824143302 from "./p2025-08-24-143302.webp";
import p20250824153412 from "./p2025-08-24-153412.webp";
import p20250824193746 from "./p2025-08-24-193746.webp";
import p20250825231342 from "./p2025-08-25-231342.webp";
import p20250827154805 from "./p2025-08-27-154805.webp";

export type Photo = {
  image: StaticImageData;
  alt: string;
  taken?: string; // local capture time, e.g. "2025-05-20T06:13:25"
  camera?: string;
  lens?: string; // interchangeable lenses only
  exposure?: string[]; // focal length (35mm-equivalent on phones), aperture, shutter, ISO
};

const photos = [
  f20260430232635,
  f20250520061325,
  f20250520222703,
  f20250523201128,
  f20251127185544,
  f20261115103505,
  { ...f20261115103823, position: "50% 38%" }, // the centered crop cut off the top of a head
  otterPainting,
];

export const photography = [
  p20250520121355,
  p20250520123215,
  p20250520130535,
  p20250520173026,
  p20250521124629,
  p20250521161240,
  p20250521161349,
  p20250521161442,
  p20250521172735,
  p20250521172744,
  p20250521181530,
  p20250521200053,
  p20250522163106,
  p20250522195704,
  p20250522200044,
  p20250522200536,
  p20250522213045,
  p20250523165803,
  p20250523185928,
  p20250523191208,
  p20250523201408,
  p20250523203622,
  p20250824143302,
  p20250824153412,
  p20250824193746,
  p20250825231342,
  p20250827154805,
];

export const library: Photo[] = [
  { image: p20250520121355, alt: "Wooden pier with old-fashioned lamp posts stretching out over the ocean", taken: "2025-05-20T12:13:55", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["15mm", "ƒ/3.5", "1/350s", "ISO 640"] },
  { image: p20250520123215, alt: "Potted agave in sunlight against a yellow wooden wall, a person in a dark coat leaning in the shade", taken: "2025-05-20T12:32:15", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["32mm", "ƒ/4.9", "1/250s", "ISO 640"] },
  { image: p20250520130535, alt: "Beach houses and palm trees across an empty stretch of sand", taken: "2025-05-20T13:05:35", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/140s", "ISO 800"] },
  { image: p20250520173026, alt: "Storefront with a striped awning and red umbrellas, seen from a dark interior", taken: "2025-05-20T17:30:26", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/100s", "ISO 6400"] },
  { image: p20250521124629, alt: "Rolling green hills under a clear sky, mountains in the distance", taken: "2025-05-21T12:46:29", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/70s", "ISO 1600"] },
  { image: p20250521161240, alt: "Small orange funicular car climbing a hillside among purple jacaranda, office towers behind", taken: "2025-05-21T16:12:40", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/60s", "ISO 6400"] },
  { image: p20250521161349, alt: "Busy indoor food market lit by neon signs", taken: "2025-05-21T16:13:49", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/28s", "ISO 6400"] },
  { image: p20250521161442, alt: "Red neon McConnell's Fine Ice Creams sign hanging from a market ceiling", taken: "2025-05-21T16:14:42", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/27s", "ISO 6400"] },
  { image: p20250521172735, alt: "Corner of a white honeycomb-patterned building against a teal sky", taken: "2025-05-21T17:27:35", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/1500s", "ISO 640"] },
  { image: p20250521172744, alt: "Honeycomb-facade building beside a curved steel one, a city bus passing", taken: "2025-05-21T17:27:44", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/640s", "ISO 640"] },
  { image: p20250521181530, alt: "White roses in bloom, buildings blurred behind", taken: "2025-05-21T18:15:30", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["15mm", "ƒ/3.5", "1/125s", "ISO 2500"] },
  { image: p20250521200053, alt: "Cream apartment building with blue awnings above a row of parked vans", taken: "2025-05-21T20:00:53", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/1400s", "ISO 640"] },
  { image: p20250522163106, alt: "Crowded beach in hazy afternoon light", taken: "2025-05-22T16:31:06", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/140s", "ISO 640"] },
  { image: p20250522195704, alt: "Sea lions resting on rocks along the shore", taken: "2025-05-22T19:57:04", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/60s", "ISO 6400"] },
  { image: p20250522200044, alt: "Blue ocean and a rocky point, a town along the cliffs beyond", taken: "2025-05-22T20:00:44", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/85s", "ISO 6400"] },
  { image: p20250522200536, alt: "Cormorant on a sandstone rock with its beak open", taken: "2025-05-22T20:05:36", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/140s", "ISO 1000"] },
  { image: p20250522213045, alt: "Orange sunset over the ocean, a bird overhead", taken: "2025-05-22T21:30:45", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/22", "1/250s", "ISO 1600"] },
  { image: p20250523165803, alt: "Palm tree seen from directly below against a pale sky", taken: "2025-05-23T16:58:03", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["15mm", "ƒ/3.5", "1/1800s", "ISO 640"] },
  { image: p20250523185928, alt: "Person in a flower-covered garden doorway, the sun flaring behind", taken: "2025-05-23T18:59:28", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["15mm", "ƒ/3.5", "1/100s", "ISO 640"] },
  { image: p20250523191208, alt: "Terrace among palm trees overlooking turquoise surf", taken: "2025-05-23T19:12:08", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/180s", "ISO 640"] },
  { image: p20250523201408, alt: "Waves breaking against a rocky headland at sunset", taken: "2025-05-23T20:14:08", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/180s", "ISO 640"] },
  { image: p20250523203622, alt: "Homes on the cliffs above a beach as waves roll in at dusk", taken: "2025-05-23T20:36:22", camera: "Fujifilm X-M5", lens: "XC 15–45mm", exposure: ["45mm", "ƒ/5.6", "1/125s", "ISO 800"] },
  { image: p20250824143302, alt: "Path along a stone wall toward jagged gray mountains and pine forest", taken: "2025-08-24T14:33:02", camera: "iPhone 15 Pro", exposure: ["24mm", "ƒ/1.78", "1/4167s", "ISO 50"] },
  { image: p20250824153412, alt: "Clear turquoise lake below dark mountains, the sun overhead", taken: "2025-08-24T15:34:12", camera: "iPhone 15 Pro", exposure: ["14mm", "ƒ/2.2", "1/11905s", "ISO 32"] },
  { image: p20250824193746, alt: "Calm lake reflecting layered limestone mountains under scattered clouds", taken: "2025-08-24T19:37:46", camera: "iPhone 15 Pro", exposure: ["77mm", "ƒ/2.8", "1/485s", "ISO 32"] },
  { image: p20250825231342, alt: "The Milky Way over a silhouetted line of pine trees", taken: "2025-08-25T23:13:42", camera: "iPhone 15 Pro", exposure: ["24mm", "ƒ/1.78", "10s", "ISO 6400"] },
  { image: p20250827154805, alt: "Turquoise glacial lake ringed by pines and steep mountains", taken: "2025-08-27T15:48:05", camera: "iPhone 15 Pro", exposure: ["14mm", "ƒ/2.2", "1/17241s", "ISO 32"] },
];

export default photos;
