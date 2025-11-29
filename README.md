
# Loco Streamer Match Engine – Concept Product (v2)

Single-folder, fully static concept product built to demonstrate product thinking for Loco.

## What this version includes

- **Viewer micro-persona builder**  
  - 3-question quiz + basic preferences generate a fun persona title and tags.

- **Mood cards (pre-populated statements)**  
  - “I want to chill out and have fun”  
  - “I want high-energy, sweaty gameplay”  
  - “I want a fun stream in the background”  
  - “I want someone I can follow long-term”  
  Each mood sets sensible defaults and subtly shifts the matching logic.

- **Creator Style DNA**  
  - Energy, humour level, toxicity, skill focus, game type, community vibe.

- **Match Engine**  
  - Overall match score (20–99%)  
  - Separate Community Match score  
  - Animated score bars and match badges.

- **Rising Creators Radar**  
  - Shows a subset of creators flagged as `isRising`, tuned to the viewer’s vibe.

All logic runs on the front end with **vanilla JS**, and the product is deployable as a **static GitHub Page**.

## Files

- `index.html` – Layout and structure
- `style.css` – Loco-inspired dark theme UI
- `script.js` – Matching logic + persona engine
- `README.md` – This file

## How to run locally

Open `index.html` in any browser.

## How to deploy on GitHub Pages

1. Create a new public GitHub repository.
2. Upload all four files to the **root** of the repository.
3. Go to **Settings → Pages**.
4. Under "Source", choose the main branch and `/ (root)`.
5. Save. GitHub will give you a live URL.

Use that URL in your cold outreach email to Loco.
