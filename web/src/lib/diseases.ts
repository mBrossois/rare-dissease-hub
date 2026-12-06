import { diseaseGroups, type Disease } from "../data/diseases";
import type { HeaderContent } from "./homepage";

interface CmsMedia {
  url?: string | null;
  filename?: string | null;
  mimeType?: string | null;
  filesize?: number | null;
  updatedAt: string;
}

interface CmsDisease {
  id: number | string;
  title: string;
  slug: string;
  header?: Omit<HeaderContent, "author"> | number | null;
  recommendations?: CmsMedia | number | null;
  presentations?:
    | {
        id?: string | null;
        title?: string | null;
        file?: CmsMedia | number | null;
        url?: string | null;
      }[]
    | null;
  resources?: { id?: string | null; title: string; url: string }[] | null;
}

export interface DiseasePresentation {
  id: string;
  title: string;
  fileUrl?: string;
  filename?: string;
  mimeType?: string;
  filesize?: number;
  updatedAt?: string;
  url?: string;
}

export interface CmsDiseaseContent {
  disease: Disease;
  header?: HeaderContent;
  recommendations?: CmsMedia;
  presentations: DiseasePresentation[];
  resources: { id: string; title: string; url: string }[];
}

function isPopulated<T>(value: T | number | null | undefined): value is T {
  return typeof value === "object" && value !== null;
}

function mediaUrl(url: string, cmsUrl: string): string {
  return new URL(url, cmsUrl).href;
}

export function presentationUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname === "docs.google.com" &&
      /^\/presentation\/d\/[^/]+\/(present|edit)\/?$/.test(parsed.pathname)
    ) {
      parsed.pathname = parsed.pathname.replace(
        /\/(present|edit)\/?$/,
        "/embed",
      );
      parsed.search = "";
    }
    return parsed.href;
  } catch {
    return url;
  }
}

async function getGlobalAuthor(
  cmsUrl: string,
): Promise<HeaderContent["author"]> {
  const response = await fetch(
    `${cmsUrl}/admin/api/globals/author?draft=false`,
    {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) {
    throw new Error(`Author request failed with status ${response.status}`);
  }
  return response.json();
}

export async function getDisease(
  slug: string,
): Promise<CmsDiseaseContent | null> {
  const cmsUrl = import.meta.env.CMS_INTERNAL_URL || "http://127.0.0.1:3001";
  const publicCmsUrl = import.meta.env.CMS_PUBLIC_URL || cmsUrl;

  try {
    const response = await fetch(
      `${cmsUrl}/admin/api/diseases?where[slug][equals]=${encodeURIComponent(slug)}&depth=2&draft=false&limit=1`,
      {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      throw new Error(`Disease request failed with status ${response.status}`);
    }

    const result: { docs: CmsDisease[] } = await response.json();
    const disease = result.docs[0];
    if (!disease) return null;

    const [author, categoriesResponse] = await Promise.all([
      getGlobalAuthor(cmsUrl),
      fetch(
        `${cmsUrl}/admin/api/disease-categories?where[diseases][contains]=${encodeURIComponent(String(disease.id))}&depth=0&draft=false&limit=1`,
        {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(5000),
        },
      ),
    ]);
    if (!categoriesResponse.ok) {
      throw new Error(
        `Disease category request failed with status ${categoriesResponse.status}`,
      );
    }
    const categories: { docs: { title: string }[] } =
      await categoriesResponse.json();
    const category = categories.docs[0]?.title ?? "";

    return {
      disease: {
        id: String(disease.id),
        slug: disease.slug,
        name: disease.title,
        group: category,
      },
      header: isPopulated(disease.header)
        ? {
            titleItems: disease.header.titleItems,
            subtitle: category,
            description: disease.header.description,
            author,
          }
        : undefined,
      recommendations: isPopulated(disease.recommendations)
        ? {
            ...disease.recommendations,
            url: disease.recommendations.url
              ? mediaUrl(disease.recommendations.url, publicCmsUrl)
              : undefined,
          }
        : undefined,
      presentations: (disease.presentations ?? []).map((presentation) => {
        const file = isPopulated(presentation.file)
          ? presentation.file
          : undefined;
        return {
          id: presentation.id ?? presentation.title ?? "",
          title: presentation.title || disease.title,
          fileUrl: file?.url ? mediaUrl(file.url, publicCmsUrl) : undefined,
          filename: file?.filename ?? undefined,
          mimeType: file?.mimeType ?? undefined,
          filesize: file?.filesize ?? undefined,
          updatedAt: file?.updatedAt,
          url: presentationUrl(presentation.url),
        };
      }),
      resources: (disease.resources ?? []).map((resource) => ({
        id: resource.id ?? resource.url,
        title: resource.title,
        url: resource.url,
      })),
    };
  } catch (error) {
    console.warn(`Unable to load CMS disease "${slug}":`, error);
    const disease = diseaseGroups
      .flatMap((group) => group.diseases)
      .find((disease) => disease.slug === slug);
    return disease ? { disease, presentations: [], resources: [] } : null;
  }
}
