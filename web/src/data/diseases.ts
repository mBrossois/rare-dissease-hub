export interface Disease {
  id: string;
  slug: string;
  name: string;
  group: string;
}

export interface DiseaseGroup {
  name: string;
  diseases: Disease[];
}

const groups: Array<[string, string[]]> = [
  [
    "Connectivites",
    ["Lupus", "Sclérodermie", "Syndrome de Sjögren", "Connectivite mixte"],
  ],
  [
    "Myosites",
    [
      "Dermatomyosite",
      "Myosite nécrosante",
      "Myosite à inclusions",
      "Syndrome des antisynthétases",
    ],
  ],
  [
    "Vascularites",
    [
      "Vascularite à ANCA",
      "Maladie de Horton",
      "Maladie de Takayasu",
      "Maladie de Behçet",
    ],
  ],
  [
    "Maladies auto-inflammatoires",
    ["Fièvre méditerranéenne familiale", "Maladie de Still", "Syndromes CAPS"],
  ],
  [
    "Rhumatismes inflammatoires",
    ["Polyarthrite rhumatoïde", "Spondyloarthrite", "Rhumatisme psoriasique"],
  ],
  ["Maladies systémiques", ["Sarcoïdose", "Maladie à IgG4", "Amylose"]],
  [
    "Syndromes auto-immuns",
    ["Syndrome des antiphospholipides", "Syndrome de Goodpasture"],
  ],
  [
    "Atteintes pulmonaires",
    [
      "Pneumopathie interstitielle",
      "Fibrose pulmonaire",
      "Hypertension pulmonaire",
    ],
  ],
  [
    "Hématologie auto-immune",
    ["Purpura thrombopénique immun", "Anémie hémolytique auto-immune"],
  ],
  [
    "Atteintes neurologiques",
    ["Neuromyélite optique", "Myasthénie", "Encéphalite auto-immune"],
  ],
];

export const diseaseGroups: DiseaseGroup[] = groups.map(
  ([name, diseases], groupIndex) => ({
    name,
    diseases: diseases.map((disease, diseaseIndex) => ({
      id: `${groupIndex}-${diseaseIndex}`,
      slug: disease
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      name: disease,
      group: name,
    })),
  }),
);

export const slides = [
  "Introduction",
  "Epidemiology",
  "Diagnosis",
  "Treatment",
  "Follow-up",
  "References",
];
