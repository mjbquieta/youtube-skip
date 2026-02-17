function calculateDensity(text) {
  const words = text.split(" ").filter((w) => w.length > 0);
  const uniqueWords = new Set(words);
  return words.length === 0 ? 0 : uniqueWords.size / words.length;
}
