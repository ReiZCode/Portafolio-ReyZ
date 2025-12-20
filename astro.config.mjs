// @ts-check

import { defineConfig } from "astro/config";

const SITE = "https://ReiZCode.github.io";
const REPO = "Portafolio-ReyZ";

const ON_PAGES = process.env.GITHUB_PAGES === "true";

export default defineConfig({
    site: SITE,
    base: ON_PAGES ? `/${REPO}` : "",
});