// @ts-nocheck
export default {
  app(input) {
    return {
      name: "sustainit-earth",
      home: "aws",
      providers: {
        aws: { region: "us-east-1" },
      },
      removal: input.stage === "production" ? "retain" : "remove",
    };
  },
  async run() {
    const site = new sst.aws.StaticSite("Web", {
      path: ".",
      build: {
        command: "npm run build",
        output: "dist",
      },
      // For SPA routing, serve index.html on 404s
      errorPage: "index.html",
    });
    return {
      SiteUrl: site.url,
    };
  },
};
