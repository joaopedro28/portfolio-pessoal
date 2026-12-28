import type { NextConfig } from "next";

// Projetos que saíram do portfólio: o link antigo leva para a listagem.
const removedProjects = [
  "paisano-brew-co",
  "xploud-sport",
  "iron-bag",
  "salty-vibe",
  "subliarte-sublimacao",
  "use-ofelia",
  "flexpop",
  "ju-bochner",
  "doctors-first",
];

const nextConfig: NextConfig = {
  async redirects() {
    return removedProjects.map((slug) => ({
      source: `/portfolio/${slug}`,
      destination: "/portfolio",
      permanent: false,
    }));
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
