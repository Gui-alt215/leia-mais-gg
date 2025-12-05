// src/utils/getCoverSource.js
export function getCoverSource(cover) {
  if (!cover) return null;

  // Se for URL (Firebase Storage, por exemplo)
  if (typeof cover === 'string') {
    return { uri: cover };
  }

  // Se for require(...) / imagem local
  return cover;
}
