# Results — Muskingum Flood Routing: How Floodplain Storage Shaves a Deadly Crest Downstream

For Muskingum parameters K = 12 hr and time step Δt = 6 hr, a steep concrete channel (X = 0.45) translates the crest sharply with C₀ = −0.03 (numerical dip!) — while a wide natural floodplain (X = 0.10) spreads weight cleanly (C₀ = 0.28, C₁ = 0.44, C₂ = 0.28) attenuating the flood crest!

- Study ID: Tier 3 #1456 (muskingum-flood-wave-routing-attenuation)
- Bundled hub: sanh2o/open-calc-water-climate
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Linear constant K/X parameters miss overbank floodplain storage jumps; real extreme floods use nonlinear Muskingum–Cunge.
- Single-step peak proxy is illustrative; true attenuation depends on full inflow hydrograph shape.
