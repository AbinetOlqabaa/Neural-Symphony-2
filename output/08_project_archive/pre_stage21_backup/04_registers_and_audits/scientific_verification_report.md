# Stage 05 — Scientific & Historical Verification Report

Date: 2026-11-26
Scope: All 37 chapters, Parts I–XI, Glossary (`bm01_glossary`), Index (`bm02_index`), and Variant Pages Appendix (`var_p52_55_misbound`).

## 1. Mathematical Equations, Logic Expressions & Quantitative Data
All formulas, equations, thresholds, percentages, parameter counts, and chronological metrics in `Neural_Symphony.pdf` were audited segment-by-segment against the Amharic drafts:

| Location | Source Expression / Metric | Amharic Rendering | Verification |
|---|---|---|---|
| `ch03_s010` | `y = 1 if Σ(w_i * x_i) ≥ θ, else 0` | `` `y = 1` (Σ(w_i * x_i) ≥ θ ከሆነ)፣ አለበለዚያ `0` `` | Verified exact threshold logic and symbols (`w_i`, `x_i`, `θ`). |
| `ch04_s010` | `Δw_ij = η * x_i * x_j` | `` `Δw_ij = η * x_i * x_j` `` | Verified Hebbian weight update equation and variable glossary (`Δw_ij`, `η`, `x_i`, `x_j`). |
| `ch13_s003`, `ch13_s004`, `bm01_glossary_s042` | `f(x) = max(0, x)` | `f(x) = max(0, x)` | Verified ReLU mathematical definition across chapters and glossary. |
| `ch16` | ImageNet: `14 million` images, `20,000+` categories, `1,000` classes; `28% -> 26% -> 15.3% -> 2.3%`; AlexNet `650,000` neurons, `60 million` parameters (`2012`); `2010–2017` | `14 ሚሊዮን`, `20,000`, `1,000`, `28%`, `26%`, `15.3%`, `2.3%`, `650,000`, `60 ሚሊዮን`, `2010–2017` | Verified exact numeric parity; clarified lower error rate (`2.3%`) represents superior performance. |
| `ch18_s016` | ResNet (`2015`, Kaiming He et al.): up to `152` layers | `ResNet` (`2015`, ካይሚንግ ሄ), `152` ንብርብሮች | Verified depth, year, and skip-connection attribution. |
| `ch27_s006` | Energy function `E(x, y)` | `E(x, y)` | Verified EBM energy scalar mapping compatibility conventions. |

## 2. Historical Attributions & Key Dates Checked
- **1943**: McCulloch & Pitts (*A Logical Calculus of the Ideas Immanent in Nervous Activity*). Accurate.
- **1949**: Donald Hebb (*The Organization of Behavior*). Accurate.
- **1950**: Alan Turing (*Computing Machinery and Intelligence*, Turing Test). Accurate.
- **1958**: Frank Rosenblatt (Mark I Perceptron). Accurate.
- **1960**: Bernard Widrow & Marcian Hoff (Adaline / LMS). Accurate.
- **1969**: Minsky & Papert (*Perceptrons*, XOR limitation of single-layer perceptrons). Accurate.
- **1973 / 1974–1980**: Lighthill Report (1973) & First AI Winter. Accurate.
- **1986**: Rumelhart, Hinton & Williams (*Learning representations by back-propagating errors*). Accurate.
- **1989 / 1997 / 2014**: Cybenko Universal Approximation (1989), Hochreiter & Schmidhuber LSTM (1997), Cho et al. GRU (2014), Shi et al. ConvLSTM (2015). Accurate.
- **2006 / 2007 / 2012 / 2015 / 2018**: Hinton, Osindero & Teh DBN paper (2006), NVIDIA CUDA (2007), AlexNet & Dropout (2012), Batch Normalization & ResNet (2015), Turing Award to Hinton, LeCun & Bengio (2018). Accurate.

## 3. Source-Text Scientific Nuances (Translated Faithfully, Logged Without Distortion)
Per `AGENT_INSTRUCTIONS.md` (preserve author's claims without silent alteration while separating source flaws from translation defects):
1. **`SCI-001` (`ch06_s018`, p. 15)**: The English source describes Rosenblatt's Perceptron learning rule as "known as the perceptron learning rule or the delta rule". Scientifically, the Perceptron update rule applies error to thresholded binary outputs, whereas the Widrow–Hoff delta rule / LMS (covered in Ch. 7) applies gradient error to continuous linear outputs. Both the Amharic text and editorial register preserve the author's wording faithfully while flagging this distinction here and in a concise editorial note.
2. **`SCI-002` (`ch14_s010`, p. 37)**: The English source states that at test time "weights were typically scaled by the dropout probability". In standard Hinton et al. (2012) dropout, weights at test time are scaled by the *retention* probability (`p_keep = 1 - p_drop`, sometimes itself denoted `p` in early papers, which explains the phrasing ambiguity). Preserved faithfully in Amharic (`በድሮፕአውት ፕሮባቢሊቲ ይመጠኑ ነበር`) and documented cleanly as a scientific clarification note.
3. **`SCI-003` (`ch17_s027`, p. 48 vs `ch05_s019`, p. 13)**: Portrait reuse mismatch detected during PDF inspection—the exact same image asset (`img_p013_781x978_05f9d40df2c4fa06.jpg`) appears in Ch. 5 captioned as Norbert Wiener and again in Ch. 17 captioned as Geoffrey Hinton.Escalated to Stage 07 Illustration Audit & Stage 08 Production.

## 4. Calendar Notation Finding Fixed in Stage 06 (`ED-001`)
- Draft audit found 13 early chapter files (`ch03`, `ch04`, `ch08`–`ch11`, `ch14`–`ch20`) appending `ዓ.ም.` (Ethiopian Calendar marker) to Gregorian dates (`1943`–`2018`). Flagged for immediate correction in Stage 06 (`output/02_reviewed_chapters/`) to use `እ.ኤ.አ.` / Gregorian-consistent notation.

## Stage 05 Verdict
- **PASSED** for scientific fidelity of translation; zero equations, parameters, metrics, or attributions distorted in translation.
