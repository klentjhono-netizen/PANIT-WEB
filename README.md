# PANIT v3 research demo

[Open PANIT](https://klentjhono-netizen.github.io/PANIT-WEB/?v=3) · [How to use](https://klentjhono-netizen.github.io/PANIT-WEB/?v=3#guide) · [Credits and licenses](NOTICES.txt)

**Research references only.** Never use a personal image to decide whether to seek care. PANIT can miss psoriasis, give a wrong label and mistake other conditions for healthy skin. It cannot diagnose or rule out melanoma. Seek prompt medical care for a new, changing, bleeding or otherwise concerning spot.

## How it works

1. Choose an approved, de-identified JPG, PNG or WebP up to 12 MB or take a photo of a reference print. Keep text, labels and borders outside the whole image. Use even light and check the focus.
2. Confirm permission and choose **Analyze image**. **Psoriasis** and **Healthy skin** indicate visual resemblance to research photos. **Not detected** means no reliable match, including cases where image quality prevented comparison. It says nothing about the absence of disease. A damaged or unsupported file produces a file error.
3. On a match, switch **Heat map** off to see the original. The slider controls opacity. Warmer colors indicate stronger positive support for the selected CNN label. The overlay is approximate and does not locate disease, measure its severity or represent clinical risk.
4. **Save result** exports JSON. **Session log** exports CSV. Images and maps are never included. Optional AI notes use a separate CLIP model and cannot change the outcome. The practice chart runs quality checks only.

## Tests and limitations

The main test split includes 1,053 images withheld from weight fitting. Earlier runs were examined during development, so these figures need confirmation on fresh data. Quality-blocked images are already included in **Not detected**.

| Reference group | Healthy skin | Psoriasis | Not detected | Of which quality blocked | Total |
|---|---:|---:|---:|---:|---:|
| Arsenic folder | 0 | 0 | 149 | 0 | 149 |
| Eczema folder | 0 | 1 | 272 | 67 | 273 |
| Melanoma folder | 0 | 0 | 315 | 183 | 315 |
| Similar conditions | 0 | 0 | 99 | 12 | 99 |
| Normal folder | 59 | 0 | 48 | 15 | 107 |
| Psoriasis filenames | 0 | 11 | 99 | 22 | 110 |

- **Healthy skin** — 59 of 59 labels agreed with the source. The model matched 59 of 107 target images.
- **Psoriasis** — 11 of 12 labels agreed with the source. The model matched 11 of 110 target images.

These counts refer to dataset labels. They are unsuitable for estimating clinical accuracy. No independent physician confirmed these images. A result on these photos cannot guarantee that a new melanoma image will be rejected. The mixture of conditions, cameras, backgrounds, skin tones and capture styles can all change performance.

The first model declined all 49 SCIN psoriasis examples. The next run added 131 photos from 112 SCIN cases to training, including 51 photos from 32 psoriasis cases. All photographs of each selected case stayed on one side of the split. The remaining 17 psoriasis cases and 90 comparison cases were excluded from training. This is a development check because the earlier experiment already used some of these images for evaluation.

| Reference group | Healthy skin | Psoriasis | Not detected | Of which quality blocked | Total |
|---|---:|---:|---:|---:|---:|
| SCIN eczema | 0 | 0 | 30 | 13 | 30 |
| SCIN other conditions | 0 | 0 | 60 | 15 | 60 |
| SCIN psoriasis | 0 | 0 | 17 | 5 | 17 |

SCIN cases use the leading weighted condition label. A psoriasis weight of at least 0.50 or a comparison weight of at least 0.80 was required. This small, selected sample does not establish performance on new phones or in clinical use.

## Model details

MobileNetV3Small began with ImageNet weights. We fine-tuned two versions using the same frozen early layers, separate upper convolutions and separate linear heads. The first used 3,153 photos. The second used 3,284 including all of the first set. Validation loss selected epochs 5 and 4 respectively. A shared ONNX graph computes both branches. The main source is Skin Diseases Identification v1. We kept selected camera filenames in the Normal folder and six psoriasis filename families. We grouped duplicates and near duplicates before splitting. Patient identifiers are unavailable, so this cannot establish patient independence. Camera and source cues may remain.

The engine resizes the whole image to 224 × 224 pixels, then compares two 160 × 160 views from the full image and the centered 75% inset. A separate focus check uses the central square shown before analysis. Each classifier has four internal scores, including two rejection signals trained on melanoma-folder and other examples. The only publishable matches are the two target patterns. All four decisions must agree. The first branch requires at least 0.95 for the Normal category and 0.85 for psoriasis. The second requires at least 0.85 for either category. Every melanoma-folder score must be at most 0.01. Both views also need sufficient cosine similarity to a training prototype. The minimums for Normal and psoriasis are [0.6294, 0.6538] in the first branch and [0.5525, 0.5923] in the second. Validation checks informed this joint rule. Scores are never shown as probabilities of disease.

Class activation mapping uses the same linear weights as the classifier. The mean of each signed 5 × 5 map plus bias reproduces its logit. For display the app averages the two signed maps for each view, interpolates positive contributions, projects both views back onto the photo, tapers the inset edges and rescales within that photo. Heat levels cannot be compared between images. No lesion outlines were used to validate localization.

## Deployment and privacy

Only the gh-pages branch serves this demo. PANIT processes images locally. GitHub may log site and model requests. The tab clears its measurements on reload. The file named PANIT-v2.html retains its historical URL for existing links and now contains the standalone v3 build. Replace downloaded older copies. There are no source photographs in this release.

Model SHA-256 (uncompressed ONNX) `8090d5ecec415797997a4eabc1184cbd63f45f32dd87f7fdb372b23d6a083813`

For noncommercial research. See [NOTICES.txt](NOTICES.txt).
