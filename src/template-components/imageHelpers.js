import { safeUrl } from "./safeUrl";

// One Openverse search result -> the record stored in the block.
export const imageRecord = (item, url) => ({
  url,
  title: item.title || "",
  foreignUrl: safeUrl(item.foreign_landing_url) || "",
  creator: item.creator || "",
  creatorUrl: safeUrl(item.creator_url) || "",
  license: item.license || "",
  licenseUrl: safeUrl(item.license_url) || "",
  licenseVersion: item.license_version || "",
});

// Every image in the block. Blocks saved before galleries existed only have
// `imageurl` / `imageAttr`, so those count as a one-image list.
export const getImages = (attributes) => {
  const { images, imageurl, imageAttr } = attributes;
  if (Array.isArray(images) && images.length) {
    return images;
  }
  if (imageurl) {
    return [{ url: imageurl, ...(imageAttr || {}) }];
  }
  return [];
};

export const isGallery = (attributes) =>
  Array.isArray(attributes.images) && attributes.images.length > 1;

// The attributes to store for a list of images. `imageurl` / `imageAttr` always
// hold the first image, and a single image is saved the old way (no `images`),
// so existing single-image posts stay exactly as they were.
export const attributesFromImages = (list) => {
  if (!list.length) {
    return { images: [], imageurl: undefined, imageAttr: undefined };
  }
  const { url, ...attr } = list[0];
  return {
    images: list.length > 1 ? list : [],
    imageurl: url,
    imageAttr: attr,
  };
};
