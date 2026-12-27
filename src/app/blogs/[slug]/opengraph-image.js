import { blogs } from "@/app/data/blogs";
import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  cleanOgTitle,
  renderShareImage,
} from "@/lib/ogImageTemplate";

export const alt = "Inquisitive Mind Academy Blog";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);
  const title = cleanOgTitle(blog?.title);

  return renderShareImage({ title });
}
