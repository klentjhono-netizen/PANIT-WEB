# PANIT

[Open PANIT](https://klentjhono-netizen.github.io/PANIT-WEB/) · [How to use](https://klentjhono-netizen.github.io/PANIT-WEB/#guide) · [Standalone HTML](https://klentjhono-netizen.github.io/PANIT-WEB/PANIT.html) · [Sources and licenses](NOTICES.txt)

PANIT compares approved research photographs with two patterns. It cannot diagnose skin conditions or rule out melanoma. Seek prompt medical care for a new, changing, bleeding or concerning spot. No result should determine whether someone seeks care.

## Consent and privacy

- Review the consent form before opening the camera or selecting a file. You can decline. Use **Try test chart** to see the quality checks without a personal image.
- Use **Review consent** and **Withdraw & clear** to stop the camera and remove this tab’s photo, overlay and session entries. Saved downloads remain on your device.
- The browser processes images locally. The session log contains results and quality measurements. Photos and heat maps are excluded from JSON and CSV downloads.
- **Optional details** opens a separate contact form for adults. It never receives photos, screening results, filenames, health histories or session identifiers from the screening application. A participant may share a nickname, an age range or an email after separate consent. Participation is voluntary and cannot affect the model.
- Contact fields are encrypted in the browser for the designated recipient. The submission service stores ciphertext, a deletion-code digest and record metadata. Reading requires an authorized account and its private key. Before the owner activates the key, the form cannot accept submissions. Participants can delete an entry using their private deletion code. Access expires after 30 days. Expired entries are purged on the next submission, withdrawal or inbox visit. The service providers may log network requests.

## How to interpret the display

**Psoriasis** and **Healthy skin** indicate resemblance to labeled examples. **Not detected** means no reliable match was made. It can indicate a missed target, inadequate quality, or a different condition. There is no reliable catch-all diagnosis. A damaged or unsupported file gives a file error.

The adjustable heat map shows the selected class’s positive contributions to the CNN score. It uses the linear head weights and the last spatial feature map. Warmer colors show stronger relative contributions within one photo. The 5 × 5 activation grids are interpolated and projected onto the original image. A mirrored view is flipped back into alignment before combining maps. The result cannot locate a disease or measure its severity. There is no overlay for withheld labels. Optional CLIP notes do not change the screening decision.

## Research evaluation

The main test split has 1,053 photos withheld from fitting. Development included comparisons on these data. The results require fresh independent validation. Counts reflect the original labels and technical gates. Quality blocks are already included in the Not detected column.

| Reference group | Healthy skin | Psoriasis | Not detected | Quality blocks | Total |
|---|---:|---:|---:|---:|---:|
| Normal folder | 65 | 0 | 42 | 15 | 107 |
| Psoriasis filenames | 0 | 11 | 99 | 22 | 110 |
| Melanoma folder | 0 | 0 | 315 | 183 | 315 |
| Eczema folder | 0 | 1 | 272 | 67 | 273 |
| Similar conditions | 0 | 0 | 99 | 12 | 99 |
| Arsenic folder | 0 | 0 | 149 | 0 | 149 |

The model matched **11 of 110** psoriasis examples and **65 of 107** normal examples. Of 12 psoriasis matches, 11 agreed with the source label. One eczema example matched the psoriasis pattern. Of the 315 melanoma examples, 183 failed image-quality checks and 132 reached the classifier. These numbers do not establish clinical sensitivity or a guarantee of rejection.

The model withheld every label in a separate 107-case SCIN check. This included **all 17 psoriasis cases**, 30 eczema cases and 60 other cases. A further check of 100 non-overlapping SCIN cases across 12 other condition labels produced 100 withheld results, including 40 stopped by quality checks. These were selected using leading weighted differential labels of at least 0.80 for the other conditions. The labels were not independently verified. Sources, camera style, skin tones, body site and capture quality may affect results.

## Model and decision rule

Two MobileNetV3Small branches share their frozen early layers. The first was fine-tuned on 3,153 images from Skin Diseases Identification. The second included those images plus 131 SCIN images from 112 cases. Source metadata guided the selection of camera images and psoriasis filename families. Exact duplicates and estimated near-duplicates were grouped before the split. Patient identifiers are unavailable for the main set, so patient independence cannot be verified.

Both branches process the full photo and the central 75% inset as 160 × 160 RGB arrays. The central framing square guides a separate quality check. The two non-target channels represent melanoma-folder and other examples. These channels can withhold a match and never produce a disease label.

For psoriasis the four target scores must each reach 0.85. For a possible Normal match, all scores must reach 0.65 on both the original and mirrored views. For each branch and crop the engine averages the two orientations’ logits, applies softmax, then requires the mean Normal score across four outputs to reach 0.925. The mirror pass is skipped when it cannot affect a decision. The melanoma-folder score must be at most 0.01 in every required view. The minimum cosine similarities to training prototypes are 0.6294 and 0.6538 in the first branch and 0.5525 and 0.5923 in the second, ordered Normal then psoriasis. For Normal the two orientations’ similarities are averaged. These thresholds are engineering settings. Scores are not disease probabilities.

The updated Normal rule matched six additional normal-folder images on the main split. An alternative mirrored rule for psoriasis increased false matches in development and was rejected. No weights were retrained for this interface release.

The uncompressed ONNX SHA-256 is `8090d5ecec415797997a4eabc1184cbd63f45f32dd87f7fdb372b23d6a083813`. GitHub Pages serves the app from the gh-pages branch. The optional contact service has its own security boundary. No private keys or raw study photographs are distributed with this website.

For noncommercial research only. See [NOTICES.txt](NOTICES.txt).
