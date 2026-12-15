import { coupleNames } from "@/config/wedding";

/** Add only approved photographs. The original archive has one real couple portrait. */
export type GalleryPhoto = { src: string; alt: string; caption: string; position?: string };
export const galleryPhotos: readonly [GalleryPhoto, ...GalleryPhoto[]] = [
  { src: "/couple.jpg", alt: `Portrait of ${coupleNames}`, caption: "Together, by God's grace.", position: "center" },
  // Place more approved images in public/photos/ and add entries here.
];
