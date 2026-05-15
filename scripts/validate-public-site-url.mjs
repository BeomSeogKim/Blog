const value = process.env.PUBLIC_SITE_URL;

if (!value) {
  console.error("PUBLIC_SITE_URL is required for public build validation.");
  process.exit(1);
}

let url;

try {
  url = new URL(value);
} catch {
  console.error("PUBLIC_SITE_URL must be an absolute URL.");
  process.exit(1);
}

const blockedHosts = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);
const hostname = url.hostname.toLowerCase();

if (url.protocol !== "https:") {
  console.error("PUBLIC_SITE_URL must use https for public builds.");
  process.exit(1);
}

if (blockedHosts.has(hostname) || hostname.endsWith(".local")) {
  console.error("PUBLIC_SITE_URL must not point to a local development host.");
  process.exit(1);
}

if (url.pathname !== "/" || url.search || url.hash) {
  console.error("PUBLIC_SITE_URL must be an origin only, for example https://example.com.");
  process.exit(1);
}

console.log(`PUBLIC_SITE_URL validated: ${url.origin}`);
