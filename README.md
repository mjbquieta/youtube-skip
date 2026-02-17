# YouTube Skip

A Chrome extension that intelligently detects and skips filler content in YouTube videos — sponsor segments, fluff, and low-value sections — using transcript analysis and pattern detection. No AI required.

## How It Works

YouTube provides transcripts for most videos. This extension leverages that data to analyze video content in real-time:

**Sponsor Detection** — Scans transcript text for common sponsorship keywords and phrases (`"sponsor"`, `"thanks to"`, `"use code"`, `"discount"`, `"affiliate"`) to identify ad segments and their timestamps.

**Content Density Analysis** — Measures information density by calculating the ratio of unique words to total words in each segment. Low-density sections (repetitive filler, drawn-out intros) get flagged.

**Topic Shift Detection** — Splits the transcript into chunks and compares keyword overlap between segments. A sudden drop in similarity signals a topic change — useful for spotting when a creator pivots to/from sponsored content.

## Project Structure

```
youtube-skip/
├── manifest.json          # Chrome MV3 extension manifest
├── background.js          # Background service worker
├── content.js             # Content script injected on YouTube watch pages
├── ui/
│   ├── overlay.js         # Floating stats panel injected into the page
│   └── style.css          # Overlay styles
└── utils/
    ├── density.js         # Text density / fluff scoring
    ├── sponsor.js         # Keyword-based sponsor detection
    └── transcript.js      # YouTube transcript fetching & parsing
```

## Getting Started

### Prerequisites

- Google Chrome (or any Chromium-based browser)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/youtube-skip.git
   ```
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (toggle in the top right)
4. Click **Load unpacked** and select the `youtube-skip` directory
5. Navigate to any YouTube video — the extension activates automatically

## Tech Stack

- Vanilla JavaScript (no frameworks, no dependencies)
- Chrome Extension Manifest V3
- DOM APIs for UI injection

Zero build steps. No bundler, no transpilation, no `npm install`. Just load and go.

## Roadmap

- [x] Content script injection on YouTube watch pages
- [x] Video element detection
- [x] Sponsor keyword detection
- [x] Content density scoring
- [x] Floating overlay UI
- [ ] YouTube transcript fetching & parsing
- [ ] Wire analysis pipeline end-to-end
- [ ] Auto-skip detected sponsor segments
- [ ] Segment-level timeline visualization
- [ ] User controls (sensitivity, whitelist channels, toggle skip)

## Contributing

Pull requests are welcome. For major changes, open an issue first to discuss what you'd like to change.

## License

[MIT](LICENSE)
