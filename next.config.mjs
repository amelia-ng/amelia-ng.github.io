const isProd = process.env.NODE_ENV === "production";
const repoName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] || "amelia-ng.github.io";
// A repo named <user>.github.io is served from the domain root; any other
// repo is served under /<repo-name>.
const isUserSite = repoName.endsWith(".github.io");
const basePath = isProd && !isUserSite ? `/${repoName}` : "";

const nextConfig = {
  basePath,
  ...(basePath && { assetPrefix: basePath }),
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
