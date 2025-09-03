/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.travelfetish.online",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  exclude: ["/admin", "/dashboard"],
};
