---
name: velixir-sanity-cms
description: Manage Sanity CMS schemas, query data using GROQ, write documents, compile content types, and configure Sanity endpoints for Velixir website.
when_to_use: Use when adding or updating Sanity CMS schemas, modifying GROQ queries in src/sanity/lib/queries.ts, fetching CMS content in page or component files, or working with Sanity collections, products, policies, siteSettings, and contactSubmissions.
allowed-tools: Read, Write, Edit, MultiEdit, Glob, Grep, Bash
---

# Velixir Sanity CMS Skill

## Overview

Velixir uses Sanity CMS v3 to manage dynamic content such as product lists, collection metadata, founder stories, policies, contact forms, homepage configurations, and articles. Content is retrieved via GROQ queries and rendered using Next.js App Router (Server Components by default).

---

## 1. Directory Structure

* **`src/sanity/schemaTypes/`**: Holds all Sanity content type schemas:
  * `product.ts`: Detail notes, pricing, image galleries, and marketplace links.
  * `collection.ts`: Groups products into thematic collections.
  * `homepage.ts`: Stores dynamic hero text, images, and brand sections.
  * `siteSettings.ts`: Header/Footer configurations, links (Shopee, TikTok Shop, social media), and metadata.
  * `founderStory.ts`: Story narrative page copy and imagery.
  * `lendoLabArticle.ts`: Editorial articles detailing fragrance guides and design logs.
  * `policy.ts`: Dynamic legal text (Return Policy, Terms of Service, etc.).
  * `contactSubmission.ts`: Data structure for contact/message records.
  * `index.ts`: Aggregates and exports all schemas.
* **`src/sanity/lib/client.ts`**: Configures the client with correct project ID, dataset, API version, and CDN configuration.
* **`src/sanity/lib/queries.ts`**: Contains all GROQ query declarations used to fetch data.

---

## 2. Registering a New Schema

To add or update a Sanity schema:
1. Create a schema definition file under `src/sanity/schemaTypes/<schema-name>.ts`. Use standard Sanity v3 Schema definitions:
   ```typescript
   import { defineType, defineField } from 'sanity';

   export default defineType({
     name: 'newSchema',
     title: 'New Schema',
     type: 'document',
     fields: [
       defineField({
         name: 'title',
         title: 'Title',
         type: 'string',
         validation: (Rule) => Rule.required(),
       }),
     ],
   });
   ```
2. Register the schema inside [src/sanity/schemaTypes/index.ts](file:///D:/Khoa%20Lee/IT/small%20project/velixir-website/src/sanity/schemaTypes/index.ts) by importing it and adding it to the `schemaTypes` array.

---

## 3. Writing GROQ Queries

Write queries in [src/sanity/lib/queries.ts](file:///D:/Khoa%20Lee/IT/small%20project/velixir-website/src/sanity/lib/queries.ts) using the `groq` template literal.

### Key Retrieval & Hydration Rules:
* **Dereferencing**: Always use `->` to fetch properties from reference fields (e.g., `collectionRef->title` to fetch reference category properties).
* **Slug conversion**: Extract the string value of slug types using `slug.current`.
* **Coalesce**: Use `coalesce` to safely fall back to static text when references are missing:
  ```groq
  "collectionSlug": coalesce(collectionRef->slug.current, collection)
  ```
* **Filtering**: Filter out drafts and private posts using `&& isPublished == true` (for schemas that have an `isPublished` toggle) or `!(_id in path("drafts.**"))` in production fetches.

---

## 4. Fetching Data in React Server Components

Use the initialized Sanity Client to fetch data server-side:

```typescript
import { client } from '@/sanity/lib/client';
import { productBySlugQuery } from '@/sanity/lib/queries';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await client.fetch(productBySlugQuery, { slug: params.slug });
  if (!product) return {};
  
  return {
    title: `${product.name} | Velixir Parfums`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await client.fetch(productBySlugQuery, { slug: params.slug });
  if (!product) {
    return <div>Product not found</div>;
  }
  
  // Render ProductDetail with product payload
}
```

### Cache & Revalidation:
* Since Next.js is configured for server caching, customize revalidation thresholds on `client.fetch`:
  ```typescript
  const data = await client.fetch(
    query, 
    params, 
    { next: { revalidate: 3600 } } // Cache for 1 hour
  );
  ```

---

## 5. Contact Form Submissions (Write Operations)

To submit contact records directly back to Sanity from Client Components, call a secure Next.js Server Action or route handler that instantiates a write-token client. **Never expose write-tokens on client browser files.**

Example server-side submission action:
```typescript
import { createClient } from '@sanity/client';

const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-03-11',
  token: process.env.SANITY_WRITE_TOKEN, // Protected environment variable
  useCdn: false,
});

export async function submitContact(data: { name: string; email: string; message: string }) {
  return await writeClient.create({
    _type: 'contactSubmission',
    name: data.name,
    email: data.email,
    message: data.message,
    submittedAt: new Date().toISOString(),
  });
}
```
