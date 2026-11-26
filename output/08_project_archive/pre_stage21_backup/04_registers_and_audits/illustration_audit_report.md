# Stage 07 & 08 — Illustration Audit & Amharic Production Report

Date: 2026-11-26
Register: `output/04_registers_and_audits/illustration_register.csv` (69/69 source image XObjects reconciled)
Approved Output Directory: `output/03_illustrations/approved/`

## 1. Visual Audit Findings (All 69 Unique Source Images Inspected)
All 69 unique embedded XObjects extracted from `Neural_Symphony.pdf` were rendered to three full-resolution contact sheets (`.playwright-cli/sheet_1.png` .. `sheet_3.png`) and visually audited in headless Chromium:

- **Blank / Spacer Artifact (1 item — Excluded)**:
  - `img_p005_118x172` (`fm05_authors_note`): Solid white rectangle; excluded from publication layout.
- **Text-Free Editorial Artwork & Historical Portraits (19 items — Approved)**:
  - Cover motif (`img_p001`), Neural Constellation (`img_p006`), School of Athens (`img_p007`), Scrolls Hall (`img_p008`), Clockwork mechanisms & mathematician (`img_p009` ×3), Donald Hebb (`img_p012`), Cybernetics Chalkboard & Norbert Wiener (`img_p013` ×2), Frank Rosenblatt & Mark I (`img_p014`, `img_p015`), Biological Neuron (`img_p015`), Adaline console (`img_p016`), AI Winter hall (`img_p018`), Rising Spark (`img_p028`), Glowing Brain (`img_p030`), Cosmic Synapse (`img_p053`), Synaptic Spheres Tapestry (`img_p062`).
- **Source Reuse / Mismatch Defects Detected (`ILL-001`)**:
  - `img_p013_781x978` (Norbert Wiener portrait) was erroneously reused in source Chapter 17 (p. 48) under the caption "Geoffrey Hinton". Restricted portrait placement strictly to Chapter 5 (Norbert Wiener) and replaced Ch. 17 visual with an accurate localized Amharic diagram (`fig_hinton_pioneer_am.svg`).
  - Repeated generic stock/clockwork fillers across Ch. 8, Ch. 15, Ch. 17, and Parts VII–XI were deduplicated rather than reprinted identically on adjacent pages.
- **English-Labeled Technical Diagrams Recreated as Editable Amharic SVGs (25 diagrams)**:
  1. `fig_mcculloch_pitts_am.svg` (Ch. 3)
  2. `fig_hebbian_am.svg` (Ch. 4)
  3. `fig_feedback_loop_am.svg` (Ch. 5)
  4. `fig_perceptron_am.svg` (Ch. 6)
  5. `fig_adaline_am.svg` (Ch. 7)
  6. `fig_ai_winter_am.svg` (Part IV / Ch. 8)
  7. `fig_backprop_am.svg` (Ch. 9)
  8. `fig_mlp_am.svg` (Ch. 10)
  9. `fig_relu_am.svg` (Ch. 13)
  10. `fig_dropout_am.svg` (Ch. 14)
  11. `fig_gpu_parallel_am.svg` (Ch. 15)
  12. `fig_imagenet_curve_am.svg` (Ch. 16)
  13. `fig_hinton_pioneer_am.svg` (Ch. 17)
  14. `fig_cnn_am.svg` (Ch. 18)
  15. `fig_rnn_lstm_am.svg` (Ch. 19)
  16. `fig_spatiotemporal_am.svg` (Ch. 20)
  17. `fig_gradient_descent_am.svg` (Ch. 22)
  18. `fig_learning_rate_am.svg` (Ch. 22)
  19. `fig_weight_init_am.svg` (Ch. 23)
  20. `fig_overfitting_am.svg` (Ch. 24)
  21. `fig_non_convexity_am.svg` (Ch. 25)
  22. `fig_hyperparams_am.svg` (Ch. 26)
  23. `fig_ebm_landscape_am.svg` (Ch. 27)
  24. `fig_ssl_attention_am.svg` (Ch. 32)
  25. `fig_agi_frontier_am.svg` (Ch. 37)

All 25 Amharic SVG diagrams were rendered and visually verified via Playwright Chromium (`svg_gallery.png` + label spacing refinement pass).
