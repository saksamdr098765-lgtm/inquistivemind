import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  renderShareImage,
} from "@/lib/ogImageTemplate";

export const alt =
  "Inquisitive Mind Academy — Online classes across India · Home tutors in Chandigarh Tricity";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default async function Image() {
  return renderShareImage({
    title: "Inquisitive Mind Academy",
    subtitle: "Online classes across India · Home tutors in Chandigarh Tricity",
    hideHeaderTitle: true,
  });
}
