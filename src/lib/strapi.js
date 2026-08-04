const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

if (!STRAPI_URL) {
  // Fails loudly instead of every product fetch silently breaking.
  console.error(
    "Missing NEXT_PUBLIC_STRAPI_URL. Copy .env.example to .env.local and " +
      "set it to your Strapi server's address, e.g. http://localhost:1337"
  );
}

// Thin wrapper around Strapi's REST API for public GET requests.
// Strapi's "find"/"findOne" endpoints don't need an API token as long as
// you've enabled them for the Public role in
// Strapi admin > Settings > Users & Permissions Plugin > Roles > Public.
export async function strapiGet(path) {
  const res = await fetch(`${STRAPI_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Strapi request failed (${res.status}) for ${path}`);
  }
  return res.json();
}
