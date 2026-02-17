console.log("YouTube Skip: loaded");

function init() {
  const video = document.querySelector("video");

  if (!video) {
    console.log("YouTube Skip: no video found, retrying...");
    setTimeout(init, 1000);
    return;
  }

  console.log("YouTube Skip: video detected");

  // Transcript fetching will be implemented in Phase 2.
  // For now, use placeholder text to verify the pipeline works.
  const placeholderSegments = [
    { time: 0, text: "hey everyone welcome back to the channel" },
    { time: 30, text: "this video is sponsored by awesome vpn use code save20 for a discount" },
    { time: 90, text: "so today we are going to build a chrome extension from scratch" },
    { time: 150, text: "first let me explain how content scripts work in manifest v3" },
  ];

  const results = analyzeSegments(placeholderSegments);
  createOverlay(results);
}

function analyzeSegments(segments) {
  return segments.map((segment) => ({
    time: segment.time,
    text: segment.text,
    isSponsor: isSponsor(segment.text),
    density: calculateDensity(segment.text),
  }));
}

init();
