export const API_MEDIA_BASE_URL = "http://127.0.0.1:8000";

export function toMediaUrl(value) {
  if (!value) return "";
  if (typeof value !== "string") return value;
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("blob:")
  ) {
    return value;
  }
  if (value.startsWith("/")) {
    return `${API_MEDIA_BASE_URL}${value}`;
  }
  return `${API_MEDIA_BASE_URL}/${value}`;
}
