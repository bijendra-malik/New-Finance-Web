import { GalleryHorizontal, Type, type LucideIcon } from "lucide-react";
import startingImage from "../../assets/advertise-with-us/starting-img.webp";
import textAdsImage from "../../assets/advertise-with-us/text-ads.webp";
import bannerAdsImage from "../../assets/advertise-with-us/banner-ads.webp";
import bannerSizesImage from "../../assets/advertise-with-us/banner-specifications.webp";

export interface AdvertiseOption {
  title: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  desc: string;
}

export interface BannerWeightGroup {
  weightKb: number;
  sizes: { width: number; height: number }[];
}

export const ADVERTISE_START_IMAGE = startingImage;
export const ADVERTISE_BANNER_SIZES_IMAGE = bannerSizesImage;

export const ADVERTISE_INTRO_PARAGRAPHS = [
  "More than 4 Billion people of the world use the internet to stay connected and informed. Since the early 1990's there has been an exponential increase in the growth of online advertising, which has evolved into a standard for any size organisation whether small or large.",
  "Indexiafinance.com offers a medium to target and obtain website traffic for your products to deliver a marketing message to the right customers. Indexiafinance.com is geared toward defining markets through unique and useful applications so that you can expand your reach by finding new clients for your products the smart, easy and cost effective method.",
  "Indexiafinance.com has a very large viewership per day due to its high-quality content and extremely focussed Financial Product Range that lets you target the right audiences with greater precision and scale than ever before. Whether it's building awareness of your business or launching a new product, Indexiafinance.com can help you reach people that matter to you. Leverage the power of the internet and use it to increase awareness of your products.",
  "Promote your products and services using IndexiaFinance.com and get your message out to a wide prospective audience at an effective cost.",
];

export const ADVERTISE_OPTIONS: AdvertiseOption[] = [
  {
    title: "Text Ads",
    icon: Type,
    image: textAdsImage,
    alt: "Illustration of a text ad headline and call to action in an Indexia Finance browser window",
    desc: "Let IndexiaFinance.com make money for you. Place a text Ad. Text ads are the most basic type of ad on the Internet. It usually allows a headline, some text, and a call to action with a URL.",
  },
  {
    title: "Banner Ads",
    icon: GalleryHorizontal,
    image: bannerAdsImage,
    alt: "Banner ads from the 1990s to today, how rich media beats plain text links, and why banners work",
    desc: "Banner ads have been around since the start of Internet time. They are basically like text ads, except that they use pictures and rich media to get the point across. If you are looking for an effective way to advertise your website, a banner ad is far more effective. They have to be in a standard size.",
  },
];

const BANNER_SPECS: { width: number; height: number; weightKb: number }[] = [
  { width: 728, height: 90, weightKb: 35 },
  { width: 300, height: 250, weightKb: 35 },
  { width: 250, height: 250, weightKb: 35 },
  { width: 120, height: 240, weightKb: 30 },
  { width: 180, height: 150, weightKb: 20 },
  { width: 125, height: 125, weightKb: 20 },
  { width: 120, height: 90, weightKb: 20 },
  { width: 120, height: 60, weightKb: 20 },
];

/** Standard banner sizes grouped by their maximum file weight. */
export const BANNER_WEIGHT_GROUPS = BANNER_SPECS.reduce<BannerWeightGroup[]>(
  (groups, { width, height, weightKb }) => {
    const group = groups.find((entry) => entry.weightKb === weightKb);
    if (group) group.sizes.push({ width, height });
    else groups.push({ weightKb, sizes: [{ width, height }] });
    return groups;
  },
  [],
);
