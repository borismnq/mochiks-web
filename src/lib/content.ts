type MarkdownModule = {
  frontmatter: Record<string, unknown>;
  default: unknown;
};

type PageEntry = {
  title: string;
  description: string;
  slug: string;
  Content: unknown;
};

type EventEntry = {
  title: string;
  summary: string;
  date: string;
  location: string;
  slug: string;
  Content: unknown;
};

type SocialEntry = {
  posts: Array<string | { url?: string }>;
};

type BackgroundEntry = {
  images: Array<string | { url?: string }>;
};

const pageModules = import.meta.glob("../../content/pages/*.md", {
  eager: true,
}) as Record<string, MarkdownModule>;

const eventModules = import.meta.glob("../../content/eventos/*.md", {
  eager: true,
}) as Record<string, MarkdownModule>;

const socialModules = import.meta.glob("../../content/social/*.md", {
  eager: true,
}) as Record<string, MarkdownModule>;

function toSlug(path: string): string {
  const fileName = path.split("/").pop() ?? "";
  return fileName.replace(/\.md$/, "");
}

export function getPageBySlug(slug: string): PageEntry | undefined {
  const entry = Object.entries(pageModules).find(([path]) => toSlug(path) === slug);

  if (!entry) return undefined;

  const [, module] = entry;

  return {
    title: String(module.frontmatter.title ?? ""),
    description: String(module.frontmatter.description ?? ""),
    slug,
    Content: module.default,
  };
}

export function getEvents(): EventEntry[] {
  const items = Object.entries(eventModules).map(([path, module]) => ({
    title: String(module.frontmatter.title ?? ""),
    summary: String(module.frontmatter.summary ?? ""),
    date: String(module.frontmatter.date ?? ""),
    location: String(module.frontmatter.location ?? ""),
    slug: toSlug(path),
    Content: module.default,
  }));

  return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getInstagramPosts(): string[] {
  const entry = Object.entries(socialModules).find(([path]) => toSlug(path) === "instagram");
  if (!entry) return [];

  const [, module] = entry;
  const socialFrontmatter = module.frontmatter as SocialEntry;
  const posts = Array.isArray(socialFrontmatter.posts) ? socialFrontmatter.posts : [];

  return posts
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object" && typeof item.url === "string") return item.url.trim();
      return "";
    })
    .map((url) => {
      try {
        const parsed = new URL(url);
        const normalizedPath = parsed.pathname.replace(/\/+$/, "");
        return `${parsed.origin}${normalizedPath}/`;
      } catch {
        return "";
      }
    })
    .filter((url) => {
      // Accept only valid public post/reel URLs with a shortcode segment.
      const isValid = /^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/$/.test(url);
      const isPlaceholder = /REEMPLAZAR/i.test(url);
      return isValid && !isPlaceholder;
    });
}

export function getImpactBackgrounds(): string[] {
  const entry = Object.entries(socialModules).find(([path]) => toSlug(path) === "fondos");
  if (!entry) return [];

  const [, module] = entry;
  const data = module.frontmatter as BackgroundEntry;
  const images = Array.isArray(data.images) ? data.images : [];

  return images
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object" && typeof item.url === "string") return item.url.trim();
      return "";
    })
    .filter((url) => {
      if (!url) return false;
      if (url.startsWith("/")) return true;
      return /^https:\/\/.+\.(jpg|jpeg|png|webp|avif)(\?.*)?$/i.test(url);
    });
}
