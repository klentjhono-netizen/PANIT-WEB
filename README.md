# PANIT

[Open PANIT](https://klentjhono-netizen.github.io/PANIT-WEB/) · [How to use](https://klentjhono-netizen.github.io/PANIT-WEB/#guide) · [Standalone HTML](https://klentjhono-netizen.github.io/PANIT-WEB/PANIT.html) · [Sources and licenses](NOTICES.txt)

PANIT compares approved research photographs with two patterns. It cannot diagnose skin conditions or rule out a skin condition. Seek prompt medical care for a new, changing, bleeding or concerning spot. No result should determine whether someone seeks care.

## Consent and privacy

- Review the consent form before opening the camera or selecting a file. You can decline. Use **Try test chart** to see the quality checks without a personal image.
- Use **Review consent** and **Withdraw & clear** to stop the camera and remove this tab’s photo, overlay and session entries. Saved downloads remain on your device.
- The browser processes images locally. The session log contains results and quality measurements. Photos and heat maps are excluded from JSON and CSV downloads.
- **Optional details** opens a separate contact form for adults. It never receives photos, screening results, filenames, health histories or session identifiers from the screening application. A participant may share a nickname, an age range or an email after separate consent. Participation is voluntary and cannot affect the model.
- Contact fields are encrypted in the browser for the designated recipient. The submission service stores ciphertext, a deletion-code digest and record metadata. Reading requires an authorized account and its private key. Before the owner activates the key, the form cannot accept submissions. Participants can delete an entry using their private deletion code. Access expires after 30 days. Expired entries are purged on the next submission, withdrawal or inbox visit. The service providers may log network requests.

## How to interpret the display

**Psoriasis** and **Healthy skin** indicate resemblance to labeled examples. **Not detected** means no reliable match was made. It can indicate a missed target, inadequate quality, or a different condition. There is no reliable catch-all diagnosis. A damaged or unsupported file gives a file error.

The adjustable heat map shows the selected class’s positive contributions to the CNN score. It uses the linear head weights and the last spatial feature map. Warmer colors show stronger relative contributions within one photo. The 5 × 5 activation grids are interpolated and projected onto the original image. The result cannot locate a disease or measure its severity. There is no overlay for withheld labels. The hosted app offers optional visual notes. The standalone HTML in this repository omits that feature to limit download size. Both use the same screening models.

## Browser evaluation

These counts come from one Chromium run of the app using archived research photos. The main collection has 1,053 photos withheld from fitting. We used outcomes from this split to compare candidate filters, so these are development results. Source labels were not independently verified. Quality blocks already count toward Not detected.

| Source label | Healthy skin | Psoriasis | Not detected | Quality blocks | Total |
|---|---:|---:|---:|---:|---:|
| Psoriasis | 0 | 23 | 87 | 22 | 110 |
| Healthy skin | 59 | 0 | 48 | 15 | 107 |
| Other conditions | 0 | 4 | 832 | 262 | 836 |

The previous browser model matched 11 of 110 psoriasis examples. The retrained app matched 23 of 110 (20.9%) and missed 87. Of 27 psoriasis results, 23 agreed with the reference label (85.2%). Of the 836 other images, 832 received no match (99.5%), including 262 that failed quality checks. The remaining 4 received a false psoriasis match.

**A separate 107-photo SCIN check produced no matches at all. PANIT missed every one of its 17 psoriasis examples.** The remaining 90 photos were outside the two target classes. This is a major limitation for use on new photos. Camera type, framing, skin tone, body site and the original data sources may affect results. The main dataset lacks patient IDs, so different photos of one person could occur in several partitions.

The Python evaluation of the same release returned 24 of 110 psoriasis matches, 64 of 107 healthy skin matches and three false matches among 836 other photos. Python and Chromium differed on 7 of 1,160 final outputs. Image decoding, resizing and quantized inference may differ by platform. The browser counts appear in the How to use tab.

## How the app makes a match

A MobileNetV3Small CNN initialized with ImageNet weights was fine-tuned on 700 photos labeled healthy skin (320) or psoriasis (380). The CNN compares the full photo and a centered 75% crop, each resized to 160 × 160. Each view must give the same class a softmax score of at least 0.75. These scores do not estimate disease probability.

A separate filter can withhold a proposed match. It uses the previous frozen two-branch network on the two views and their reflections, plus a frozen DINOv2 Small encoder with a linear classifier trained on 3,284 photos. The training pool includes a wider range of skin patterns. The filter can never issue an additional condition label. It cannot reject every out-of-scope image. The quality and similarity thresholds remain experimental.

The heat map is calculated from the binary CNN. It does not explain the rejection filter. The main ONNX file has SHA-256 `6c4e1676f4d8a3c640f67ea0b1a82b2969bcf54b44f8ece2c7e0e70638750fc2`. GitHub Pages serves the site from the gh-pages branch. No study photos, participant information or private keys are included.

For noncommercial research only. See [NOTICES.txt](NOTICES.txt).
