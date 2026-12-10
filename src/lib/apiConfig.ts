export const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN?.replace(/\/$/, "") ||
  (typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://localhost:8000"
    : "https://apis.zaptechnologies.online");

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || `${API_ORIGIN}/api`;

export const SITE_ORIGIN =
  import.meta.env.VITE_SITE_ORIGIN?.replace(/\/$/, "") || "https://zaptechnologies.online";
