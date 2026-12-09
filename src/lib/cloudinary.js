// Cloudinary delivery helpers. Local /public paths are mapped to the matching
// Cloudinary public ID under the team-automatons folder (existing behaviour).

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dmaiwu7zn";
export const CLOUDINARY_FOLDER_PREFIX = "team-automatons";

export const INTRO_VIDEO_URL = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/f_auto:video,q_auto/v1/${CLOUDINARY_FOLDER_PREFIX}/intro-video`;

/**
 * Transforms a local path into an optimised Cloudinary URL.
 * External URLs and empty values are returned unchanged.
 *
 * @param {string} src - e.g. "/team/2026/Rajvardhan.webp"
 * @param {string} transformations - Cloudinary transformation string, e.g. "w_800"
 */
export function getCloudinaryUrl(src, transformations = "w_500") {
  if (!src) return src;
  if (src.startsWith("http") || src.startsWith("//")) return src;

  const cleanPath = src.startsWith("/") ? src.slice(1) : src;
  const lastDotIndex = cleanPath.lastIndexOf(".");
  const pathWithoutExt = lastDotIndex !== -1 ? cleanPath.substring(0, lastDotIndex) : cleanPath;

  const publicId = `${CLOUDINARY_FOLDER_PREFIX}/${pathWithoutExt}`;
  const encodedPublicId = publicId.split("/").map(encodeURIComponent).join("/");

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,${transformations}/v1/${encodedPublicId}`;
}
