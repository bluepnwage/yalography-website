import type { StaticImageData } from "next/image";
import gazebo from "@/public/slideshow/dress-lg.webp";
import blue from "@/public/services/portrait/gsigxzfi3kcm4l4p4gul-lg.webp";
import curls from "@/public/about/tj-project-md.jpg";
import villa from "@/public/slideshow/villa-lg.webp";
import bride from "@/public/services/portrait/of8hydqvsi7zhmvnchi9-lg.webp";
import dusk from "@/public/services/DSC00324-Recovered-Recovered copy-lg.webp";
import chef from "@/public/services/commercial/DSC00804-lg.webp";
import smoke from "@/public/projects/fashion-thumbnail.jpg";
import boutique from "@/public/projects/class-boutique-thumbnail.jpg";
import wings from "@/public/services/DSC08341 copy-lg.webp";
import stylist from "@/public/services/portrait/lqpu4gdtydig8zokc3if-lg.webp";
import gold from "@/public/services/commercial/DSC01911-lg.webp";
import red from "@/public/services/portrait/rrtno8lakqedpdwyltof-lg.webp";
import shore from "@/public/services/portrait/qvdgwwtziuqlxakxinz7-lg.webp";
import embrace from "@/public/services/DSC08217 copy-lg.webp";
import sunset from "@/public/services/DSC00283-Recovered-lg.webp";

export type GalleryPhoto = {
  src: StaticImageData;
  category: "Portraits" | "Fashion" | "Maternity" | "Commercial";
  title: string;
  alt: string;
  focus?: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  { src: gazebo, category: "Fashion", title: "Caught in the wind", alt: "A pink gown billows beside a white gazebo on the coast", focus: "61% 50%" },
  { src: blue, category: "Portraits", title: "Blue on blue", alt: "A woman in a cobalt suit seated against a blue backdrop", focus: "50% 24%" },
  { src: curls, category: "Portraits", title: "After hours", alt: "Close portrait framed by curls against a burgundy backdrop" },
  { src: villa, category: "Commercial", title: "Beacon Hill", alt: "Yellow loungers by a turquoise pool at a beachfront villa" },
  { src: bride, category: "Portraits", title: "The bride", alt: "A bride turns toward the camera holding a red and white bouquet", focus: "50% 18%" },
  { src: dusk, category: "Maternity", title: "Last light", alt: "An expectant mother in flowing pink fabric at dusk" },
  { src: chef, category: "Commercial", title: "Finishing touches", alt: "A chef sprinkles seasoning over a dish", focus: "50% 10%" },
  { src: smoke, category: "Fashion", title: "Red smoke", alt: "A model in black and sunglasses surrounded by red smoke", focus: "50% 26%" },
  { src: boutique, category: "Commercial", title: "Class Boutique", alt: "Two travelers with matching luggage on the waterfront", focus: "43% 50%" },
  { src: wings, category: "Maternity", title: "Wings", alt: "White fabric rises like wings around an expectant mother", focus: "50% 36%" },
  { src: stylist, category: "Commercial", title: "The stylist", alt: "A hairstylist in a white blazer holding her tools", focus: "50% 15%" },
  { src: gold, category: "Fashion", title: "In gold", alt: "A model in a gold evening dress under pink and blue lights", focus: "50% 12%" },
  { src: red, category: "Fashion", title: "Scarlet", alt: "A red tulle gown spread over a staircase", focus: "50% 12%" },
  { src: shore, category: "Portraits", title: "At the water’s edge", alt: "A couple standing together in the surf", focus: "50% 15%" },
  { src: embrace, category: "Maternity", title: "Waiting for you", alt: "A kneeling partner kisses an expectant mother’s belly", focus: "50% 24%" },
  { src: sunset, category: "Maternity", title: "Violet sky", alt: "An expectant mother on a terrace beneath a violet sunset", focus: "50% 32%" }
];

export const galleryCategories = ["All", "Portraits", "Fashion", "Maternity", "Commercial"] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export const formatGalleryIndex = (n: number) => String(n).padStart(2, "0");