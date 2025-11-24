export const STORAGE_KEYS = {
  AUTH: "blog_app_auth",
  USERS: "blog_app_users",
} as const;

export const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const AUTH_REDIRECTS = {
  afterLogin: "/dashboard",
  afterLogout: "/",
  login: "/auth/login",
  register: "/auth/register",
} as const;

