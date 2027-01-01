// Asset manifest.
// Hero / journal plates live under public/assets/ref/ and are never repeated below the hero.
// Personal photos and verified project outputs belong under public/assets/ with these exact names.
// Never supply fabricated screenshots, metrics, or field observations.
export const assets = {
  hero: {
    file: "hero-forest.jpg",
    ratio: "16/9",
    alt: "Misty layered tropical rainforest canopy with a flycatcher on a mossy log",
    note: "Cover plate only (public/assets/ref/hero-forest.jpg).",
    ready: true,
  },
  portrait: {
    file: "portrait.jpg",
    ratio: "4/5",
    alt: "Portrait of Hanshal Bobate",
    note: "Genuine portrait photograph — warm natural outdoor light, vertical 4:5 crop.",
    ready: true,
  },
  observerCollage: {
    file: "observer-collage.png",
    ratio: "4/5",
    alt: "Optional archival backing texture for The Observer section",
    note: "Optional transparent torn-paper collage distinct from the hero collage.",
    ready: true,
  },
  wildid: {
    file: "field.jpg",
    ratio: "4/5",
    alt: "Tiger stripe pattern segmentation and matching output from WildID",
    note: "Real WildID output, camera-trap frame, or Blender synthetic render. No invented scores.",
    ready: true,
  },
  birdid: {
    file: "bird.jpg",
    ratio: "4/3",
    alt: "Bird identification reference plate or running UI screenshot",
    note: "Genuine field bird photo or verified Flask app UI screenshot (no fabricated rankings).",
    ready: true,
  },
  ugv: {
    file: "schematic.png",
    ratio: "4/3",
    alt: "Ground vehicle depth estimation and Follow-the-Gap perception output",
    note: "Real depth-map / YOLO fusion frame, rover render, or chassis photo from the UGV stack.",
    ready: true,
  },
  whtui: {
    file: "terminal.png",
    ratio: "16/10",
    alt: "WhTUI terminal interface screenshot",
    note: "Authentic terminal screenshot with phone numbers, contacts, and private messages redacted.",
    ready: true,
  },
  g1saathi: {
    file: "architecture.png",
    ratio: "16/9",
    alt: "G1Saathi RAG retrieval and multi-agent trace screenshot",
    note: "Verified screenshot of a grounded local response or real repository architecture diagram.",
    ready: true,
  },
  energy: {
    file: "board.jpg",
    ratio: "4/3",
    alt: "ESP32 smart energy monitor breadboard and relay hardware",
    note: "Photograph of Hanshal's actual ESP32 prototype hardware (patent application in progress).",
    ready: true,
  },
  photo1: {
    file: "photo-01.jpg",
    ratio: "16/10",
    alt: "Wide forest canopy or habitat photograph by Hanshal Bobate",
    note: "Own wide landscape, forest, or wildlife photograph (16:10).",
    ready: true,
  },
  photo2: {
    file: "photo-02.jpg",
    ratio: "3/4",
    alt: "Vertical wildlife or trail encounter photograph by Hanshal Bobate",
    note: "Own vertical wildlife or nature photograph (3:4).",
    ready: true,
  },
  photo3: {
    file: "photo-03.jpg",
    ratio: "1/1",
    alt: "Square hill ridge, travel, or dusk photograph by Hanshal Bobate",
    note: "Own square landscape, travel, or night-sky photograph (1:1).",
    ready: true,
  },
  field: {
    file: "field-01.jpg",
    ratio: "3/2",
    alt: "Field photograph 01 by Hanshal Bobate",
    note: "Own wildlife or habitat photograph only, never generated (3:2).",
    ready: true,
  },
  field2: {
    file: "field-02.jpg",
    ratio: "4/5",
    alt: "Field photograph 02 by Hanshal Bobate",
    note: "Own vertical forest or birding photograph only, never generated (4:5).",
    ready: true,
  },
  field3: {
    file: "field-03.jpg",
    ratio: "1/1",
    alt: "Field photograph 03 by Hanshal Bobate",
    note: "Own astronomy, landscape, or travel photograph only (1:1).",
    ready: true,
  },
};
export type AssetId = keyof typeof assets;
