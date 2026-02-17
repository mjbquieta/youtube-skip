function calculateDensity(text) {
  const words = text.split("").length;
  const uniqueWords = new Set(text.split(" "));
  return uniqueWords.size / words;
}
