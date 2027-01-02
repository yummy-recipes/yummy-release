import { defineConfig } from "checkly";

export default defineConfig({
  projectName: "Yummy",
  logicalId: "yummy-release",
  repoUrl: "https://github.com/yummy-recipes/yummy-release",
  checks: {
    frequency: 10,
    locations: ["eu-central-1"],
    tags: ["production"],
    checkMatch: "__checks__/**/*.check.ts",
  },
  cli: {
    runLocation: "eu-central-1",
  },
});
