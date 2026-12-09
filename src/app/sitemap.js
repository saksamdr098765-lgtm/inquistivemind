import { getAllCourses } from "@/app/data/courses";
import { blogs } from "@/app/data/blogs";
import { services } from "@/app/data/services";
import { locations } from "@/app/data/locations";
import { getSiteUrl } from "@/lib/siteUrl";

function parseBlogLastModified(blog) {
  const rawDate = blog?.lastUpdated || blog?.updatedAt || blog?.publishedAt;
  if (!rawDate) return undefined;
  const parsed = new Date(rawDate);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap() {
  const siteUrl = getSiteUrl();

  // 1. Core indexable static pages (omit lastModified where no reliable per-URL date exists)
  const staticPages = [
    { url: `${siteUrl}`, changeFrequency: "daily", priority: 1.0 },
    { url: `${siteUrl}/courses`, changeFrequency: "daily", priority: 0.95 },
    { url: `${siteUrl}/book-free-trial`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/find-tutor`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/become-a-tutor`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/blogs`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/services`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/locations`, changeFrequency: "weekly", priority: 0.8 },
  ];

  // 2. Dynamic Course Routes
  const coursePages = getAllCourses().map((course) => ({
    url: `${siteUrl}/courses/${course.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // 3. Dynamic Blog Routes (real publishedAt / lastUpdated dates)
  const blogPages = (blogs || []).map((blog) => {
    const lastModified = parseBlogLastModified(blog);
    return {
      url: `${siteUrl}/blogs/${blog.slug}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });

  // 4. Dynamic Services Routes
  const servicePages = (services || []).map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // 5. Dynamic Locations Routes
  const locationPages = (locations || []).map((location) => ({
    url: `${siteUrl}/locations/${location.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...coursePages, ...blogPages, ...servicePages, ...locationPages];
}
