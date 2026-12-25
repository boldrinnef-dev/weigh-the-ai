# Weigh the AI

A one-page 3D site about AI model launches.

- **The scale:** weigh an OpenAI model against an Anthropic model, by test score or by price.
- **The AI graveyard:** a wide view of retired models. Pick a grave to fly down to it, leave a flower, then go to the next one or back to the wide view.
- **Open graves:** a countdown to the next announced shutdowns.

## Run it

It is plain HTML and JavaScript with no build step.

    python3 -m http.server 8000

Then open http://localhost:8000. Three.js 0.158.0 and the fonts load from a CDN, so you need to be online.

## Update the data

All data is at the top of `app.js`:

- `M`: models on the scale (name, test score, price per million tokens)
- `G`: retired models (name, maker, launch date, shutdown date, epitaph)
- `NX`: coming shutdowns (name, maker, shutdown date)

Maker is `0` for OpenAI and `1` for Anthropic. When a model in `NX` shuts down, move it to `G`.
If the number of graves changes, update the rows in `layout` so that they add up to the total.

## Sources

- Scores and prices: Artificial Analysis Intelligence Index v5.1, through [BenchLeader](https://www.benchleader.com/benchmarks/aa_intelligence_index_v5)
- [Anthropic model retirement dates](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [OpenAI shutdown dates](https://aiadoption.org/record/ai-model-retirements/)

Checked 24 to 25 December 2026. Launch dates still need checking against each company's own announcements.

Fan-made. Not affiliated with OpenAI or Anthropic. The epitaphs are jokes.
