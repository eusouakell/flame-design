# Flame Core — Typography Foundations v0.1
Candidate for approval. No color token changes. Light, Dark and High Contrast share typography.
## Families
Anybody (display), Inter (UI), Space Mono (code and metadata). Lettering is an original asset, not an installed typeface. 
Sources: https://fonts.google.com/specimen/Anybody ; https://github.com/rsms/inter ; https://github.com/googlefonts/spacemono . Verify and retain OFL notices when obtaining fonts. No font binaries included.
## Integration
Merge the primitive and semantic DTCG 2025.10 JSON files before resolving aliases. CSS uses rem (16px design reference), unitless line heights and no fixed heights. Load fonts separately. Native mapping is guidance: iOS use Dynamic Type / UIFontMetrics, Android use sp and platform font scaling; test tracking, font names and fallback.
Figma CSV is a manual text-style mapping, not a native importer. Width presets are separate number tokens and optional CSS font-stretch; actual width depends on loading the variable face with the correct axis range. Default width is 100%. Never apply to form labels. Fluent adapter overrides only font families; base sizes, line heights and weights remain upstream to reduce regression risk. 
## Acceptance tests (pending)
Portuguese accents and glyphs; long words; zoom/text resize 200%; WCAG 1.4.12 overrides (line height 1.5, paragraph spacing 2em, letter spacing .12em, word spacing .16em); no clipping; narrow reflow; native accessibility scale; numeric tables and fallback; contrast from approved colors; no text embedded solely in imagery. 
Font rendering, Figma import, browser compatibility and platform compilation have not been tested. Alias resolution checked programmatically. 
## Preview
Open specimen.html in a browser with internet access to load Google Fonts. Otherwise fallback fonts are used. Preview is not a production implementation.
