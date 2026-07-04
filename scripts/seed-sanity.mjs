import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load env vars from .env.local
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envConfig = dotenv.parse(fs.readFileSync(envPath));
  for (const k in envConfig) {
    process.env[k] = envConfig[k];
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env.local');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-06-22',
  token,
  useCdn: false,
});

// Import products list from static data
const products = [
  {
    slug: "russian-bear",
    name: "VELIXIR RUSSIAN BEAR",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 290.000₫",
    notes: ["Siberian Pine", "Black Leather", "Russian Birch Tar"],
    topNotes: ["Siberian Pine", "Coriander Seed", "Spiced Cardamom"],
    heartNotes: ["Birch Tar", "Black Tea Accord", "Turkish Rose"],
    baseNotes: ["Leather Accord", "Smoky Oud", "Atlas Cedarwood", "Amber"],
    description: "Inspired by the untamed Siberian wilderness, Russian Bear is a bold, powerful blend of dewy pine needle, smoky birch tar, and rich black leather. Made for the modern man who commands presence and leaves a trail of courage.",
    mood: "Commanding, bold, dark and magnetic",
    sizes: ["15ml", "50ml", "100ml"],
    imagePath: "product-russian-bear.png",
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: true
  },
  {
    slug: "french-roaster",
    name: "VELIXIR FRENCH ROASTER",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 290.000₫",
    notes: ["Roasted Coffee", "Dark Chocolate", "Spiced Vanilla"],
    topNotes: ["French Espresso", "Bergamot", "Cocoa Powder"],
    heartNotes: ["Hazelnut", "Spiced Cardamom", "Dark Chocolate"],
    baseNotes: ["Bourbon Vanilla", "Atlas Cedarwood", "Amberwood", "Soft Musk"],
    description: "French Roaster captures the warm, sophisticated atmosphere of a Parisian cafe at dawn. A complex, intoxicating blend of freshly roasted coffee, dark cocoa, and creamy vanilla, balanced by clean cedarwood.",
    mood: "Sophisticated, warm, sweet and gourmand",
    sizes: ["15ml", "50ml", "100ml"],
    imagePath: "product-french-roaster.png",
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: true
  },
  {
    slug: "american-eagle",
    name: "VELIXIR AMERICAN EAGLE",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 290.000₫",
    notes: ["Salty Marine", "Sage", "Fresh Amber"],
    topNotes: ["Grapefruit", "Sea Salt Accord", "Crushed Mint"],
    heartNotes: ["Sage Leaf", "Geranium Leaf", "Solar Amber"],
    baseNotes: ["Coastal Vetiver", "Driftwood", "Dry Sandalwood"],
    description: "Inspired by the spirit of freedom and soaring heights, American Eagle is a fresh, aquatic scent with a metallic shine. Combining sea salt breeze with herbal sage and deep coastal vetiver.",
    mood: "Fresh, energetic, free and clean",
    sizes: ["15ml", "50ml", "100ml"],
    imagePath: "product-american-eagle.png",
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: true
  },
  {
    slug: "dutch-lion",
    name: "VELIXIR DUTCH LION",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 290.000₫",
    notes: ["Sweet Orange", "Noble Saffron", "Tuscan Leather"],
    topNotes: ["Sweet Orange Peel", "Saffron Spice", "Black Pepper"],
    heartNotes: ["Tuscan Leather", "Geranium Buds", "Royal Patchouli"],
    baseNotes: ["Sandalwood Oil", "Rich Oud", "Musk Accord"],
    description: "A majestic fragrance of royal orange and deep leather, Dutch Lion represents heritage, power, and solar courage. Vibrant orange top notes subside to reveal a commanding heart of saffron and black leather.",
    mood: "Majestic, royal, vibrant and courageous",
    sizes: ["15ml", "50ml", "100ml"],
    imagePath: "product-dutch-lion.png",
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: true
  },
  {
    slug: "swan",
    name: "VELIXIR SWAN",
    subtitle: "Eau De Parfum for Women",
    priceText: "From 290.000₫",
    notes: ["White Rose", "Powdery Musk", "Sweet Peach"],
    topNotes: ["White Peach", "Dewy Greens", "Bergamot"],
    heartNotes: ["Royal White Rose", "Jasmine Petals", "Iris Powder"],
    baseNotes: ["Powdery Musk", "Warm Amber", "Sandalwood"],
    description: "Swan is an elegant, ethereal fragrance celebrating grace, purity, and quiet majesty. The delicate sweetness of white peach merges with a soft royal rose heart and a powdery, clean musk trail.",
    mood: "Graceful, pure, soft and ethereal",
    sizes: ["15ml", "50ml", "100ml"],
    imagePath: "product-swan.png",
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "female",
    collection: "The Mythological Legends",
    isFeatured: false
  },
  {
    slug: "demeter",
    name: "VELIXIR DEMETER",
    subtitle: "Eau De Parfum for Women",
    priceText: "From 790.000₫",
    notes: ["Wild Jasmine", "Sweet Peach", "Golden Amber"],
    topNotes: ["White Peach", "Crushed Ivy Leaves"],
    heartNotes: ["Atelier Jasmine Buds", "Ethereal Lily"],
    baseNotes: ["Sandalwood", "Sweet Amber", "Soft Musk"],
    description: "Demeter is an elegant, warm floral fragrance celebrating agriculture, abundance, and the golden summer heat.",
    mood: "Ethereal, warm, sweet and graceful",
    sizes: ["15ml", "50ml", "100ml"],
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "female",
    collection: "The Mythological Legends",
    isFeatured: false
  },
  {
    slug: "athena",
    name: "VELIXIR ATHENA",
    subtitle: "Eau De Parfum for Unisex",
    priceText: "From 790.000₫",
    notes: ["Noble Olive Leaf", "Spiced Sage", "Sacred Cedar"],
    topNotes: ["Olive Leaf", "Bergamot"],
    heartNotes: ["Sage", "Geranium"],
    baseNotes: ["Cedarwood", "Amberwood"],
    description: "Athena embodies wisdom, strategy, and divine courage. A clean, herbal aromatic blend of olive leaf and warm cedar.",
    mood: "Wise, structured, clean and commanding",
    sizes: ["15ml", "50ml", "100ml"],
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "unisex",
    collection: "The Mythological Legends",
    isFeatured: false
  },
  {
    slug: "icarus",
    name: "VELIXIR ICARUS",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 790.000₫",
    notes: ["Sea Breeze Accord", "Bright Grapefruit", "Warm Sandalwood"],
    topNotes: ["Sea Salt", "Grapefruit"],
    heartNotes: ["Crushed Mint", "Sage"],
    baseNotes: ["Sandalwood", "Driftwood"],
    description: "Inspired by the flight towards the sun, Icarus is a soaring, fresh aquatic fragrance with notes of sea salt and warm woods.",
    mood: "Fresh, free, daring and bright",
    sizes: ["15ml", "50ml", "100ml"],
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: false
  },
  {
    slug: "orion",
    name: "VELIXIR ORION",
    subtitle: "Eau De Parfum for Men",
    priceText: "From 790.000₫",
    notes: ["Smoky Birch Tar", "Black Tea", "Atlas Cedarwood"],
    topNotes: ["Siberian Pine", "Cardamom"],
    heartNotes: ["Black Tea", "Birch Tar"],
    baseNotes: ["Leather Accord", "Cedarwood"],
    description: "Named after the mighty hunter of the stars, Orion is a dark, warm, and magnetic blend of black tea, cedar, and smoky leather.",
    mood: "Magnetic, dark, commanding and mysterious",
    sizes: ["15ml", "50ml", "100ml"],
    shopeeUrl: "https://shopee.vn/",
    tiktokUrl: "https://www.tiktok.com/",
    gender: "male",
    collection: "The Mythological Legends",
    isFeatured: false
  }
];

async function seed() {
  console.log('Starting Sanity seeding...');

  for (const product of products) {
    console.log(`Processing product: ${product.name}`);
    let mainImageRef = undefined;

    if (product.imagePath) {
      const fullPath = path.resolve(process.cwd(), 'public/images', product.imagePath);
      if (fs.existsSync(fullPath)) {
        try {
          const imageAsset = await client.assets.upload('image', fs.createReadStream(fullPath), {
            filename: product.imagePath,
          });
          mainImageRef = {
            _type: 'image',
            asset: {
              _type: 'reference',
              _ref: imageAsset._id,
            },
          };
          console.log(`Uploaded image asset: ${imageAsset._id} for ${product.name}`);
        } catch (e) {
          console.error(`Failed to upload image for ${product.name}:`, e);
        }
      }
    }

    const doc = {
      _id: `product-${product.slug}`,
      _type: 'product',
      name: product.name,
      slug: {
        _type: 'slug',
        current: product.slug,
      },
      subtitle: product.subtitle,
      priceText: product.priceText,
      sizes: product.sizes,
      gender: product.gender,
      collection: product.collection,
      description: product.description,
      notes: product.notes,
      topNotes: product.topNotes,
      heartNotes: product.heartNotes,
      baseNotes: product.baseNotes,
      mood: product.mood,
      shopeeUrl: product.shopeeUrl,
      tiktokUrl: product.tiktokUrl,
      isFeatured: product.isFeatured,
      isPublished: true,
      sortOrder: 0,
      ...(mainImageRef ? { mainImage: mainImageRef } : {}),
    };

    try {
      await client.createOrReplace(doc);
      console.log(`Successfully upserted product: ${product.slug}`);
    } catch (e) {
      console.error(`Failed to upsert product ${product.slug}:`, e);
    }
  }

  // Also seed a default Homepage to make sure the site works and isn't empty/laggy
  const homepageDoc = {
    _id: 'page-home',
    _type: 'page',
    title: 'Trang chủ Velixir',
    slug: {
      _type: 'slug',
      current: 'home',
    },
    pageType: 'homepage',
    seoTitle: 'Velixir Parfums | Redefining Luxury',
    seoDescription: 'Discover Velixir fragrances inspired by legends and crafted for modern icons.',
    isPublished: true,
    sections: [
      {
        _key: 'hero-1',
        _type: 'heroVideoSection',
        isEnabled: true,
        eyebrow: 'VELIXIR PARFUMS',
        title: 'Redefining Luxury',
        subtitle: 'Myths reborn through scent.',
        video: '/video/video draft hero section.mp4',
        primaryCtaText: 'Discover Collection',
        primaryCtaUrl: '/fragrances',
        secondaryCtaText: 'Shop on Shopee',
        secondaryCtaUrl: 'https://shopee.vn/',
      },
      {
        _key: 'grid-1',
        _type: 'productGridSection',
        isEnabled: true,
        title: 'EVERY MYTH HAS ITS SCENT',
        subtitle: 'Discover fragrances shaped by legends, crafted for modern icons.',
        genderFilter: 'all',
        limit: 4,
      },
      {
        _key: 'benefits-1',
        _type: 'benefitsSection',
        isEnabled: true,
      }
    ]
  };

  try {
    await client.createOrReplace(homepageDoc);
    console.log('Successfully upserted default Homepage document!');
  } catch (e) {
    console.error('Failed to seed default homepage document:', e);
  }

  console.log('Seeding finished successfully!');
}

seed();
