import { MetadataRoute } from "next";

interface User {
  id: number;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE_URL =
    process.env.NEXT_PUBLIC_BASE_URL || "https://jsonplaceholder.typicode.com";
  const SITE_URL = "https://local.com";

  let userEntries: MetadataRoute.Sitemap = [];

  try {
    const response = await fetch(`${BASE_URL}/users`);
    const users: User[] = await response.json();

    userEntries = users.map((user) => ({
      url: `${SITE_URL}/users/${user.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch (error) {
    console.error("Sitemap: Error fetching users", error);
  }

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/users`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/users/new`,
      lastModified: new Date(),
      changeFrequency: "never",
      priority: 0.5,
    },
  ];

  return [...staticEntries, ...userEntries];
}
