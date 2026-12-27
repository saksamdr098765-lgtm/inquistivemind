import { getLocation, locations } from "@/app/data/locations";
import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  cleanOgTitle,
  renderShareImage,
} from "@/lib/ogImageTemplate";

export const alt = "Inquisitive Mind Academy Location";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export async function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.slug,
  }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const location = getLocation(slug);
  const title = cleanOgTitle(location?.title);

  return renderShareImage({ title });
}
