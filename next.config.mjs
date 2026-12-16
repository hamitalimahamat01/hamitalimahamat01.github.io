/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // génère un site 100 % statique dans /out
  trailingSlash: true,
  images: { unoptimized: true },
  // Si le dépôt n'est PAS nommé <pseudo>.github.io, définir BASE_PATH="/nom-du-depot"
  basePath: process.env.BASE_PATH || "",
};

export default nextConfig;
