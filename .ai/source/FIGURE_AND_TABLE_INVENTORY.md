# Figure and Table Inventory — Source Extraction Summary

Inspected all 101 PDF pages using `pdf-lib` XObject stream extraction (`.ai/scripts/inspect_pdf_images.ts`) and `pdfjs-dist` operator lists.

- Total unique embedded image XObjects: **69** (extracted to `output/03_illustrations/original/`)
- Text-based mathematical formulas: Present on PDF p. 11 (Ch. 3: `y = 1 if Σ(w_i * x_i) ≥ θ, else 0`), p. 12 (Ch. 4: `Δw_ij = η * x_i * x_j`), p. 35 (Ch. 13: `f(x) = max(0, x)`), p. 56 (Ch. 19: `h_t = f(W_xh * x_t + W_hh * h_{t-1} + b_h)`, `y_t = g(W_hy * h_t + b_y)`), p. 76 (Ch. 27: `E(x, y)`).
- Formal multi-column source tables: None in prose chapters (Glossary p. 55 & p. 100 and Index p. 101 use structured list/dictionary entries; TOC p. 4 uses tabular leader layout).
- Note on image reuse: Several editorial artworks/diagrams are reused across multiple chapters in the source PDF (e.g., `img_p062` appears on 10 pages; `img_p006`, `img_p073`, `img_p081` appear on 4 pages each). Full caption, label, and localization decisions are tracked in `output/04_registers_and_audits/illustration_register.csv` in Stage 07–08.

| Figure ID | Source PDF page(s) | Extracted asset | Dimensions (px) | Encoding | Initial classification | Audit status |
|---|---|---|---|---|---|---|
| FIG-001 | p. 1 | `img_p001_472x752_cfe3ef88459c8d52.jpg` | 472×752 | [ /FlateDecode /DCTDecode ] | Decorative/layout gradient asset | Pending Stage 07 audit |
| FIG-002 | p. 5 | `img_p005_118x172_e25651fc382cf0ab.jpg` | 118×172 | [ /FlateDecode /DCTDecode ] | Decorative/layout gradient asset | Pending Stage 07 audit |
| FIG-003 | p. 6, 21, 31, 35 | `img_p006_672x384_d747e9096e628c41.jpg` | 672×384 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 4 PDF pages) | Pending Stage 07 audit |
| FIG-004 | p. 7, 8 | `img_p007_512x512_3acd7c43a667c9d7.jpg` | 512×512 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-005 | p. 8 | `img_p008_336x192_7b959e2afbd08a4c.jpg` | 336×192 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-006 | p. 9 | `img_p009_781x1433_550293d97ffc691f.jpg` | 781×1433 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-007 | p. 9 | `img_p009_781x584_d747520f55764fbb.jpg` | 781×584 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-008 | p. 9 | `img_p009_727x482_98997bff63364886.jpg` | 727×482 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-009 | p. 10, 11 | `img_p010_859x483_2c808c1ae0ea8c45.jpg` | 859×483 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-010 | p. 11 | `img_p011_565x414_55993dc3fb323d15.raw` | 565×414 | /FlateDecode | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-011 | p. 12 | `img_p012_685x923_0f5930a8b6e016df.jpg` | 685×923 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-012 | p. 12 | `img_p012_685x528_b997210d790c16a6.jpg` | 685×528 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-013 | p. 13, 20 | `img_p013_368x258_722737389f044867.jpg` | 368×258 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-014 | p. 13 | `img_p013_781x667_6dac1b74e9d44046.jpg` | 781×667 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-015 | p. 13, 48 | `img_p013_781x978_05f9d40df2c4fa06.jpg` | 781×978 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-016 | p. 14 | `img_p014_859x1067_75604bf40c244539.jpg` | 859×1067 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-017 | p. 15 | `img_p015_500x574_6397f15b75543ab6.jpg` | 500×574 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-018 | p. 15, 33 | `img_p015_740x256_ab2968e3d8cd22a9.jpg` | 740×256 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-019 | p. 15 | `img_p015_781x520_04f03e8887e25765.jpg` | 781×520 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-020 | p. 16 | `img_p016_781x373_096731754da6a3c0.jpg` | 781×373 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-021 | p. 16, 36 | `img_p016_500x271_c1a1d72498963988.jpg` | 500×271 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-022 | p. 16 | `img_p016_781x611_6cb310b797e70319.jpg` | 781×611 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-023 | p. 17 | `img_p017_859x859_2e9b6052ffe6fd20.jpg` | 859×859 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-024 | p. 18 | `img_p018_256x256_4ecc457c2347f2bd.jpg` | 256×256 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-025 | p. 19 | `img_p019_600x366_1d72fab0967c2224.jpg` | 600×366 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-026 | p. 22 | `img_p022_330x319_a273b43fce4b6f60.jpg` | 330×319 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-027 | p. 23 | `img_p023_700x312_ac9679e3b708b781.jpg` | 700×312 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-028 | p. 24 | `img_p024_369x287_c11ab8d2ffe8e267.jpg` | 369×287 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-029 | p. 25, 51 | `img_p025_754x425_2aead8847ad71ccf.jpg` | 754×425 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-030 | p. 26 | `img_p026_781x259_44e3718945000399.jpg` | 781×259 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-031 | p. 27 | `img_p027_781x552_4498e5ef42cfe1b2.jpg` | 781×552 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-032 | p. 28, 29 | `img_p028_192x336_5312421ef1b65e01.jpg` | 192×336 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-033 | p. 30, 32 | `img_p030_512x512_82219a3abc786e3e.jpg` | 512×512 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-034 | p. 34 | `img_p034_781x600_791ca780e4cd5c74.jpg` | 781×600 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-035 | p. 37 | `img_p037_781x291_49b2f0426f42a0c6.jpg` | 781×291 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-036 | p. 38, 57 | `img_p038_578x264_e413e4c85d6906a1.jpg` | 578×264 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-037 | p. 39, 61 | `img_p039_627x376_589f6f39e8402019.jpg` | 627×376 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-038 | p. 40 | `img_p040_781x447_7ae4428c6117b9d3.jpg` | 781×447 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-039 | p. 41 | `img_p041_781x536_3fdaf52ed380c5ca.jpg` | 781×536 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-040 | p. 42 | `img_p042_781x1433_afe0975379c4f49c.jpg` | 781×1433 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-041 | p. 43 | `img_p043_781x458_14ba044ce36ce5f9.jpg` | 781×458 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-042 | p. 44 | `img_p044_781x378_1e2259e167f80424.jpg` | 781×378 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-043 | p. 45 | `img_p045_781x586_1064f35f2609be7b.jpg` | 781×586 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-044 | p. 46 | `img_p046_781x441_a7deb0492ccf3fcb.jpg` | 781×441 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-045 | p. 47 | `img_p047_781x408_b586e7293d99f273.jpg` | 781×408 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-046 | p. 49, 50, 59 | `img_p049_859x484_89da86e937710edf.jpg` | 859×484 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 3 PDF pages) | Pending Stage 07 audit |
| FIG-047 | p. 52 | `img_p052_685x486_839f39f39769466e.jpg` | 685×486 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-048 | p. 53, 54 | `img_p053_672x384_93681f09fa53e6e1.jpg` | 672×384 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-049 | p. 56 | `img_p056_498x344_4bcf2d0d56f14829.jpg` | 498×344 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-050 | p. 58 | `img_p058_510x289_c3664bb96daf1ba7.jpg` | 510×289 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-051 | p. 60 | `img_p060_470x380_b6c6490a82f8d2e3.jpg` | 470×380 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-052 | p. 62, 64, 75, 84, 85, 87, 93, 94, 96, 98 | `img_p062_859x484_cfbe4e9f32da101c.jpg` | 859×484 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 10 PDF pages) | Pending Stage 07 audit |
| FIG-053 | p. 63 | `img_p063_781x503_8376188ca858c699.jpg` | 781×503 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-054 | p. 65 | `img_p065_781x494_f9083c870821950d.jpg` | 781×494 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-055 | p. 66 | `img_p066_781x366_b05e40345bf0e74a.jpg` | 781×366 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-056 | p. 67 | `img_p067_781x494_39d1604f48245fdb.jpg` | 781×494 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-057 | p. 68 | `img_p068_685x353_e752877f2b5b0076.jpg` | 685×353 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-058 | p. 69 | `img_p069_781x439_9e2ac3231d403a32.jpg` | 781×439 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-059 | p. 70 | `img_p070_781x409_411140a9d4e5c73c.jpg` | 781×409 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-060 | p. 71 | `img_p071_781x212_a2ba026d763b9d36.jpg` | 781×212 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-061 | p. 72 | `img_p072_781x586_65399b7f2c09524f.jpg` | 781×586 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-062 | p. 73, 86, 88, 97 | `img_p073_781x441_e41a95ede7bb1bfc.jpg` | 781×441 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 4 PDF pages) | Pending Stage 07 audit |
| FIG-063 | p. 74 | `img_p074_781x469_b9e16e73663b5e20.jpg` | 781×469 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-064 | p. 76, 78, 89 | `img_p076_781x277_4523efca0f106f3e.jpg` | 781×277 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 3 PDF pages) | Pending Stage 07 audit |
| FIG-065 | p. 77, 79, 90 | `img_p077_781x273_a86b795796bb802f.jpg` | 781×273 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 3 PDF pages) | Pending Stage 07 audit |
| FIG-066 | p. 80, 91 | `img_p080_781x287_3def54691c3bd828.jpg` | 781×287 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 2 PDF pages) | Pending Stage 07 audit |
| FIG-067 | p. 81, 92, 95, 99 | `img_p081_781x725_4f9158eedfb2649c.jpg` | 781×725 | [ /FlateDecode /DCTDecode ] | Editorial illustration / diagram (reused on 4 PDF pages) | Pending Stage 07 audit |
| FIG-068 | p. 82 | `img_p082_781x781_c9cbaa5b151e2c74.jpg` | 781×781 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
| FIG-069 | p. 83 | `img_p083_612x969_486875a5eed86c75.jpg` | 612×969 | [ /FlateDecode /DCTDecode ] | Editorial illustration / historical figure / technical diagram | Pending Stage 07 audit |
