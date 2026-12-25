/** Uploads live under /video/upload/ or /image/upload/ on Cloudinary. */
export const isVideo = (url: string) =>
  url.includes("/video/upload/") || /\.(mp4|webm|ogg|mov)$/i.test(url);
