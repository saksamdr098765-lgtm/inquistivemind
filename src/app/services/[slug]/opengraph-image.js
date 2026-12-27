import { services } from "@/app/data/services";
import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  cleanOgTitle,
  renderShareImage,
} from "@/lib/ogImageTemplate";

export const alt = "Inquisitive Mind Academy Service";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const title = cleanOgTitle(service?.title);

  return renderShareImage({ title });
}
