export const getImageUrl = (imagePath) => {
  if (!imagePath) {
    return "https://via.placeholder.com/360x260?text=No+Image";
  }

  const normalizedPath = imagePath.replace(/\\/g, "/").trim();

  if (normalizedPath.startsWith("http") || normalizedPath.startsWith("//")) {
    return normalizedPath;
  }

  const cleanedPath = normalizedPath.replace(/^\/?uploads\//i, "");
  const encodedPath = encodeURI(cleanedPath);
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

  return `${baseUrl.replace(/\/+$/, "")}/uploads/${encodedPath}`;
};
