export const categories = ["Semua", "Asam-Basa", "Pengendapan", "Termokimia", "Indikator"];

export const reagents = [
  {
    id: "hcl",
    formula: "HCl",
    name: "Asam Klorida",
    color: "#42d8f6",
    tags: ["Asam-Basa", "Termokimia"],
  },
  {
    id: "naoh",
    formula: "NaOH",
    name: "Natrium Hidroksida",
    color: "#80a5ff",
    tags: ["Asam-Basa"],
  },
  {
    id: "pp",
    formula: "Fenolftalein",
    name: "Indikator",
    color: "#e49cff",
    tags: ["Asam-Basa", "Indikator"],
  },
  {
    id: "cuso4",
    formula: "CuSO₄",
    name: "Tembaga Sulfat",
    color: "#5b9bff",
    tags: ["Pengendapan"],
  },
  { id: "agno3", formula: "AgNO₃", name: "Perak Nitrat", color: "#b3c6e8", tags: ["Pengendapan"] },
  { id: "nacl", formula: "NaCl", name: "Natrium Klorida", color: "#8fdfd6", tags: ["Pengendapan"] },
  { id: "h2o", formula: "H₂O", name: "Akuades", color: "#53cfff", tags: [] },
  { id: "mg", formula: "Mg", name: "Pita Magnesium", color: "#c3baff", tags: ["Termokimia"] },
];

export const experiments = [
  {
    id: "titrasi",
    title: "Titrasi Asam–Basa",
    slug: "titrasi-asam-basa",
    category: "Asam–Basa",
    reagents: ["hcl", "naoh", "pp"],
    equation: "HCl + NaOH → NaCl + H₂O",
    color: "#e165f7",
    description: "Amati perubahan warna fenolftalein saat larutan bergeser dari asam ke basa.",
    observation: "Bening → magenta keunguan",
    type: "Netralisasi · Eksoterm",
    safety: "Larutan asam dan basa kuat bersifat korosif.",
    startPh: 1.5,
    targetPh: 11.8,
    targetTemp: 30,
  },
  {
    id: "endapan",
    title: "Reaksi Pengendapan",
    slug: "reaksi-pengendapan",
    category: "Pengendapan",
    reagents: ["agno3", "nacl"],
    equation: "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    color: "#e6f7ff",
    description: "Lihat partikel putih perak klorida terbentuk dan mengendap di dasar labu.",
    observation: "Terbentuk endapan putih AgCl",
    type: "Pengendapan",
    safety: "Limbah yang mengandung perak perlu penanganan khusus.",
    startPh: 7,
    targetPh: 7,
    targetTemp: 25,
  },
  {
    id: "eksoterm",
    title: "Reaksi Eksoterm",
    slug: "reaksi-eksoterm",
    category: "Termokimia",
    reagents: ["hcl", "mg"],
    equation: "Mg + 2HCl → MgCl₂ + H₂↑",
    color: "#38efff",
    description: "Pantau kenaikan suhu dan gelembung gas hidrogen saat magnesium bereaksi.",
    observation: "Gelembung gas hidrogen",
    type: "Redoks · Eksoterm",
    safety: "Hidrogen mudah terbakar. Simulasi ini tidak menghasilkan gas nyata.",
    startPh: 1.5,
    targetPh: 3.2,
    targetTemp: 54,
  },
];

export type Experiment = (typeof experiments)[number];

export function matchExperiment(selected: string[]) {
  return experiments.find(
    (experiment) =>
      selected.length === experiment.reagents.length &&
      experiment.reagents.every((id) => selected.includes(id)),
  );
}

export function readings(
  experiment: Experiment | undefined,
  progress: number,
  volume: number,
  molarity: number,
) {
  const start = experiment?.startPh ?? 7;
  const energy = Math.min(1.25, 0.75 + volume / 250 + molarity / 2);
  const shift = experiment ? (experiment.targetPh - start) * (0.9 + molarity) : 0;
  const change = progress === 0 ? 0 : 1 - (1 - progress) ** 1.5;
  return {
    ph: Math.min(14, Math.max(0, start + shift * change)),
    temperature: 25 + ((experiment?.targetTemp ?? 25) - 25) * energy * change,
  };
}
