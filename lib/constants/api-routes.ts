const apiUrl =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_API_URL_PROD
    : process.env.NEXT_PUBLIC_API_URL_LOCAL;

export const API_ROUTES = {
  AUTH: {
    login: `${apiUrl}/auth/v1/admin/login`,
    logout: `${apiUrl}/auth/v1/logout`,
    me: `${apiUrl}/auth/v1/admin/me`,
    refresh: `${apiUrl}/auth/v1/admin/token/refresh`,
  },
  PRODUCTS: {
    search: `${apiUrl}/catalog-service/api/v2/admin/sku`,
  },
  BUNDLES: {
    generate: `${apiUrl}/catalog-service/api/v2/admin/bundles`,
    create: `${apiUrl}/catalog-service/api/v2/admin/bundles/products`,
  },
};
