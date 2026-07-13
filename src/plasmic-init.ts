import { initPlasmicLoader } from "@plasmicapp/loader-nextjs/react-server-conditional";
import {
  VelixirHeroVideo,
  VelixirProductGrid,
  VelixirProductCarousel,
  VelixirCollectionBanner,
  VelixirEditorialSection,
  VelixirFounderQuote,
  VelixirLendoLabPreview,
  VelixirCTABanner,
  VelixirBenefitsRow,
} from "@/components/plasmic/PlasmicComponents";

export const PLASMIC = initPlasmicLoader({
  projects: [
    {
      id: process.env.NEXT_PUBLIC_PLASMIC_PROJECT_ID || "dummy-id",
      token: process.env.PLASMIC_PROJECT_API_TOKEN || "dummy-token",
    },
  ],
  preview: process.env.VERCEL_ENV !== "production" && process.env.NODE_ENV !== "production",
  platformOptions: {
    nextjs: {
      appDir: true,
    },
  },
});

// 1. VelixirHeroVideo
PLASMIC.registerComponent(VelixirHeroVideo, {
  name: "VelixirHeroVideo",
  displayName: "Banner video đầu trang",
  description: "Khu vực video lớn đầu trang với tiêu đề, mô tả và nút kêu gọi hành động.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "Redefining Luxury",
    },
    subtitle: {
      type: "string",
      displayName: "Nhãn nhỏ",
      defaultValue: "VELIXIR PARFUMS",
    },
    video: {
      type: "string",
      displayName: "Video (Đường dẫn hoặc URL)",
      defaultValue: "/videos/hero.mp4",
    },
    posterImage: {
      type: "imageUrl",
      displayName: "Ảnh đại diện video",
      defaultValue: "/images/hero-poster.jpg",
    },
    primaryCtaText: {
      type: "string",
      displayName: "Chữ nút chính",
      defaultValue: "Discover Collection",
    },
    primaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút chính",
      defaultValue: "/fragrances",
    },
    secondaryCtaText: {
      type: "string",
      displayName: "Chữ nút phụ",
      defaultValue: "Shop on Shopee",
    },
    secondaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút phụ",
      defaultValue: "https://shopee.vn/",
    },
  },
});

// 2. VelixirProductGrid
PLASMIC.registerComponent(VelixirProductGrid, {
  name: "VelixirProductGrid",
  displayName: "Lưới sản phẩm",
  description: "Hiển thị danh sách sản phẩm theo dạng lưới sang trọng.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "EVERY MYTH HAS ITS SCENT",
    },
    subtitle: {
      type: "string",
      displayName: "Mô tả ngắn",
      defaultValue: "Discover fragrances shaped by legends, crafted for modern icons.",
    },
    eyebrow: {
      type: "string",
      displayName: "Nhãn nhỏ",
      defaultValue: "The Collection",
    },
    collectionSlug: {
      type: "string",
      displayName: "Bộ sưu tập (Slug)",
      description:
        "Để trống để hiện tất cả sản phẩm. Nhập đúng slug của Bộ sưu tập trong Sanity Studio (mục Bộ sưu tập → Slug).",
    },
    maxItems: {
      type: "number",
      displayName: "Số sản phẩm tối đa",
      defaultValue: 8,
      min: 1,
      max: 24,
    },
    spacing: {
      type: "choice",
      displayName: "Khoảng cách trên dưới",
      options: ["compact", "normal", "spacious"],
      defaultValue: "spacious",
    },
    showHeader: {
      type: "boolean",
      displayName: "Hiện tiêu đề khối",
      defaultValue: true,
    },
  },
});

// 3. VelixirProductCarousel
PLASMIC.registerComponent(VelixirProductCarousel, {
  name: "VelixirProductCarousel",
  displayName: "Slider sản phẩm",
  description: "Hiển thị sản phẩm dạng trượt ngang.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "EXPLORE THE FRAGRANCES",
    },
    subtitle: {
      type: "string",
      displayName: "Mô tả ngắn",
      defaultValue: "Swipe to discover scent stories",
    },
    eyebrow: {
      type: "string",
      displayName: "Nhãn nhỏ",
      defaultValue: "Featured",
    },
    collectionSlug: {
      type: "string",
      displayName: "Bộ sưu tập (Slug)",
      description:
        "Để trống để hiện tất cả sản phẩm. Nhập đúng slug của Bộ sưu tập trong Sanity Studio (mục Bộ sưu tập → Slug).",
    },
    maxItems: {
      type: "number",
      displayName: "Số sản phẩm tối đa",
      defaultValue: 8,
      min: 1,
      max: 24,
    },
    spacing: {
      type: "choice",
      displayName: "Khoảng cách trên dưới",
      options: ["compact", "normal", "spacious"],
      defaultValue: "normal",
    },
    showHeader: {
      type: "boolean",
      displayName: "Hiện tiêu đề khối",
      defaultValue: true,
    },
  },
});

// 4. VelixirCollectionBanner
PLASMIC.registerComponent(VelixirCollectionBanner, {
  name: "VelixirCollectionBanner",
  displayName: "Banner bộ sưu tập",
  description: "Banner giới thiệu bộ sưu tập hoặc chiến dịch mới.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "THE GOLDEN HOUR",
    },
    subtitle: {
      type: "string",
      displayName: "Mô tả ngắn",
      defaultValue: "A timeless luxury fragrance campaign.",
    },
    image: {
      type: "imageUrl",
      displayName: "Hình ảnh",
    },
    minHeight: {
      type: "string",
      displayName: "Chiều cao tối thiểu trong editor",
      defaultValue: "520px",
    },
    primaryCtaText: {
      type: "string",
      displayName: "Chữ nút chính",
      defaultValue: "Explore Collection",
    },
    primaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút chính",
      defaultValue: "/fragrances",
    },
  },
});

// 5. VelixirEditorialSection
PLASMIC.registerComponent(VelixirEditorialSection, {
  name: "VelixirEditorialSection",
  displayName: "Khối nội dung thương hiệu",
  description: "Khu vực hình ảnh và nội dung kể chuyện thương hiệu.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "INSPIRED BY LEGENDS",
    },
    description: {
      type: "string",
      displayName: "Nội dung",
      defaultValue: "Velixir transforms ancient myths into modern scent rituals.",
    },
    image: {
      type: "imageUrl",
      displayName: "Hình ảnh",
    },
    primaryCtaText: {
      type: "string",
      displayName: "Chữ nút chính",
      defaultValue: "Discover Our Story",
    },
    primaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút chính",
      defaultValue: "/story",
    },
    imageRight: {
      type: "boolean",
      displayName: "Hình ảnh bên phải",
      defaultValue: false,
    },
    fullWidth: {
      type: "boolean",
      displayName: "Chiều rộng toàn màn hình",
      defaultValue: false,
    },
  },
});

// 6. VelixirFounderQuote
PLASMIC.registerComponent(VelixirFounderQuote, {
  name: "VelixirFounderQuote",
  displayName: "Trích dẫn Founder",
  description: "Khối trích dẫn hoặc thông điệp từ nhà sáng lập.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    eyebrow: {
      type: "string",
      displayName: "Nhãn nhỏ",
      defaultValue: "A MESSAGE FROM THE FOUNDER",
    },
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "Scents of Mythological Grace",
    },
    description: {
      type: "string",
      displayName: "Nội dung trích dẫn",
      defaultValue: "Myths are not stories that never happened, but stories that happen over and over again.",
    },
  },
});

// 7. VelixirLendoLabPreview
PLASMIC.registerComponent(VelixirLendoLabPreview, {
  name: "VelixirLendoLabPreview",
  displayName: "Bài viết Lendo-Lab",
  description: "Hiển thị các bài viết hoặc cảm hứng công thức mùi hương.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "THE LENDO-LAB DIARY",
    },
    subtitle: {
      type: "string",
      displayName: "Mô tả ngắn",
      defaultValue: "Insights into modern scent chemistry.",
    },
  },
});

// 8. VelixirCTABanner
PLASMIC.registerComponent(VelixirCTABanner, {
  name: "VelixirCTABanner",
  displayName: "Banner kêu gọi hành động",
  description: "Banner có nút điều hướng đến Shopee, TikTok Shop hoặc trang khác.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    title: {
      type: "string",
      displayName: "Tiêu đề",
      defaultValue: "EXPLORE THE VELIXIR CATALOGUE",
    },
    description: {
      type: "string",
      displayName: "Nội dung",
      defaultValue: "Discover the full fragrance universe of Velixir.",
    },
    eyebrow: {
      type: "string",
      displayName: "Nhãn nhỏ",
      defaultValue: "Velixir Parfums",
    },
    primaryCtaText: {
      type: "string",
      displayName: "Chữ nút chính",
      defaultValue: "View Catalogue",
    },
    primaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút chính",
      defaultValue: "/fragrances",
    },
    secondaryCtaText: {
      type: "string",
      displayName: "Chữ nút phụ",
      defaultValue: "Shop on Shopee",
    },
    secondaryCtaUrl: {
      type: "string",
      displayName: "Đường dẫn nút phụ",
      defaultValue: "https://shopee.vn/",
    },
    spacing: {
      type: "choice",
      displayName: "Khoảng cách trên dưới",
      options: ["compact", "normal", "spacious"],
      defaultValue: "normal",
    },
  },
});

// 9. VelixirBenefitsRow
PLASMIC.registerComponent(VelixirBenefitsRow, {
  name: "VelixirBenefitsRow",
  displayName: "Dòng lợi ích dịch vụ",
  description: "Hiển thị các lợi ích như chính hãng, giao hàng, tư vấn mùi hương.",
  defaultStyles: {
    width: "100%",
  },
  props: {
    isEnabled: {
      type: "boolean",
      displayName: "Bật hiển thị",
      defaultValue: true,
    },
  },
});
