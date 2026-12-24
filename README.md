# PANIT WEB v2.1

[Open the PANIT research demo](https://klentjhono-netizen.github.io/PANIT-WEB/) · [How to use PANIT](https://klentjhono-netizen.github.io/PANIT-WEB/#guide) · [Sources and licenses](NOTICES.txt)

**New images receive photo-quality checks only.** PANIT cannot identify or exclude melanoma, psoriasis or other conditions. A previously displayed “Psoriasis” or “Healthy skin” label cannot establish what a spot is. Seek prompt medical care for a new, changing, bleeding or concerning spot.

## How to use the research demo

1. Wait for **Research mode · v2.1**. Replace old offline copies. If an old tab is still open, close and reopen it.
2. Use **Try test chart** and **Check quality** to practice with an image that contains no skin.
3. Choose **Open camera** or **Upload image** for authorized research materials without identifying information. Choose **Check image**. New captures and unregistered uploads return **No skin assessment** with technical measurements only. Neither the confirmation box nor passing a quality check can enable classification.
4. Use **Save result** for JSON or **Session log → Export CSV**. The app withholds all disease labels, model scores and AI notes on new images, including images of psoriasis.

GitHub Pages serves the app and model files and can log requests for them. The app processes images on your device. It sends no photographs, results or session records to a server. Do not use patient photos.

## How the restriction works

Before inference, the app checks the dimensions and SHA-256 digest of the complete decoded RGB pixels against the 46 archived internal test tiles. Only an exact 80 × 80 match can replay the study. Failed verification, including an unavailable digest API, gives no skin assessment. Filenames, metadata, confidence and user declarations cannot establish a match. The registry contains no photographs or target labels.

The original digital experiment used full prepared tiles without a camera gate. Replay uses those same inputs and the frozen cutoff. Results say **Marked pattern**, **Clearer pattern** or **Uncertain**. Those words describe reference patterns only. Additional visual notes are optional on the hosted page. Changing the interface language never changes the decision.

This is a restriction on where the CNN can run. It does not detect a new condition or add an unknown class to the trained model. The CNN weights, pilot scores and development partitions are unchanged. **For noncommercial research only.**

## Original pilot and limitations

This separate pilot used 114 psoriasis-labeled photos. An AI assistant selected one visibly marked region and one clearer region per photo. Both regions from each photo stayed together in the same split. Training used 73 pairs, calibration used 18 and testing used 23. Matching regions within each photo reduces differences in image source and size. Other biases can remain.

No clinician verified the regional labels. Clearer areas may also be affected. The score reflects the model's preference between two visual patterns. It cannot estimate a person's chance of disease. Even high scores can be wrong. On a separate comparison of 48 SCIN regions the model withheld eight labels and matched two marked regions to clearer skin. Performance across skin tones and real-world capture conditions remains unverified.

The app runs a MobileNetV3Small CNN exported to ONNX. A separate CLIP model compares visible features with fixed phrases. Visual notes never affect the CNN result. Quality thresholds, translations and descriptions need expert review.

## Hosting

The self-contained website lives on the **gh-pages** branch. The Python application on **main** is separate. GitHub Pages can serve this branch directly from **/(root)**. Keep the versioned binary files beside the HTML and scripts. No server-side inference or API key is needed.

For a local test, run `python3 -m http.server 3000 --bind 127.0.0.1` in this directory and visit <http://127.0.0.1:3000/>. Camera access requires localhost or HTTPS.

## Sources and terms

- Development data came from [Sayed Hossain Jobayer, Skin Diseases Identification v1](https://www.kaggle.com/datasets/sayedhossainjobayer/skin-diseases-identification), listed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). This pilot selected, cropped, normalized and augmented matched regions. Respect the attribution, noncommercial and share-alike terms for covered material and adaptations. Rights and consent for individual photos remain unverified.
- [SCIN, Google Research and contributors](https://github.com/google-research-datasets/scin) was used only for evaluation. No source photographs, study records or SCIN images are distributed here.
- The classifier was initialized with [Keras MobileNetV3Small](https://keras.io/api/applications/mobilenet/) ImageNet weights. Visual notes use [Xenova's quantized export of OpenAI CLIP](https://huggingface.co/Xenova/clip-vit-base-patch32). See [notices](NOTICES.txt) for third-party terms.
