const sponsorList = [
  "sponsor",
  "thanks to",
  "use code",
  "discount",
  "affiliate",
];

export function isSponsor(text) {
  const lowerText = text.toLowerCase();
  return sponsorList.some((keyword) => lowerText.includes(keyword));
}
