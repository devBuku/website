import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Shared per-page metadata: title, description, canonical URL and the social
 * preview fields that point at the generated `/og` image.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      url: path,
      images: [
        {
          url: "/og",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${description}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og"],
    },
  };
}
