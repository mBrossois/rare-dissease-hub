import {
  diseaseGroups as fallbackDiseaseGroups,
  type Disease,
  type DiseaseGroup,
} from "../data/diseases";

interface CmsDiseaseCategory {
  id: number | string;
  title: string;
  diseases?: (number | string | CmsDisease)[] | null;
}

interface CmsDisease {
  id: number | string;
  title: string;
  slug: string;
}

export async function getDiseaseGroups(): Promise<DiseaseGroup[]> {
  const cmsUrl = import.meta.env.CMS_INTERNAL_URL || "http://127.0.0.1:3001";

  try {
    const response = await fetch(
      `${cmsUrl}/admin/api/disease-categories?depth=1&draft=false&limit=100`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      throw new Error(
        `Disease categories request failed with status ${response.status}`,
      );
    }

    const result: { docs: CmsDiseaseCategory[] } = await response.json();

    return result.docs.map((category) => ({
      name: category.title,
      diseases: (category.diseases ?? [])
        .filter((disease): disease is CmsDisease => typeof disease === "object")
        .map(
          (disease): Disease => ({
            id: String(disease.id),
            slug: disease.slug,
            name: disease.title,
            group: category.title,
          }),
        ),
    }));
  } catch (error) {
    console.warn("Using fallback disease categories:", error);
    return fallbackDiseaseGroups;
  }
}
