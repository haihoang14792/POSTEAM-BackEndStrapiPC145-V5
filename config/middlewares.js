module.exports = [
  "strapi::logger",
  "strapi::errors",
  //'strapi::security',
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "connect-src": ["'self'", "https://api.abico.com.vn"],
          "img-src": ["'self'", "data:", "blob:", "https://api.abico.com.vn"],
          "media-src": ["'self'", "data:", "blob:", "https://api.abico.com.vn"],
          "frame-src": ["'self'", "https://api.abico.com.vn"],
        },
      },
    },
  },
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
];
