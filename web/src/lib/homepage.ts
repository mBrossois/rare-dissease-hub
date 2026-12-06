export interface HeaderContent {
  titleItems: { title: string }[];
  subtitle: string;
  description?: string | null;
  author: {
    start: string;
    end: string;
  };
}

export interface HomepageContent {
  header: HeaderContent;
  meta?: {
    title?: string | null;
    description?: string | null;
  };
}

const fallbackHomepage: HomepageContent = {
  header: {
    titleItems: [
      { title: "Autoimmune" },
      { title: "&" },
      { title: "rare diseases" },
    ],
    subtitle: "Clinical resource hub",
    description:
      "Recommendations, presentations and trusted resources, brought together to support clinical practice.",
    author: {
      start: "Curated by",
      end: "Dr. de Neut Brossois",
    },
  },
};

export async function getGlobalAuthor(): Promise<HeaderContent["author"]> {
  const cmsUrl = import.meta.env.CMS_INTERNAL_URL || "http://127.0.0.1:3001";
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

export async function getHomepage(): Promise<HomepageContent> {
  const cmsUrl = import.meta.env.CMS_INTERNAL_URL || "http://127.0.0.1:3001";

  try {
    const [homepageResponse, author] = await Promise.all([
      fetch(`${cmsUrl}/admin/api/globals/homepage?depth=1&draft=false`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(5000),
      }),
      getGlobalAuthor(),
    ]);

    if (!homepageResponse.ok) {
      throw new Error(
        `Homepage request failed with status ${homepageResponse.status}`,
      );
    }

    const homepage: HomepageContent = await homepageResponse.json();

    if (!homepage.header || Array.isArray(homepage.header)) {
      throw new Error("Homepage does not contain a populated Header");
    }

    return {
      ...homepage,
      header: { ...homepage.header, author },
    };
  } catch (error) {
    console.warn("Using fallback homepage content:", error);
    return fallbackHomepage;
  }
}
