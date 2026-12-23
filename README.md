# PANIT WEB v2

[Open the PANIT research demo](https://klentjhono-netizen.github.io/PANIT-WEB/) · [How to use PANIT](https://klentjhono-netizen.github.io/PANIT-WEB/#guide) · [Sources and licenses](NOTICES.txt)

PANIT compares the center of a printed skin reference with visually marked and clearer regions in psoriasis-labeled photographs. **For noncommercial research only.** PANIT cannot diagnose or rule out any skin condition. Consult a qualified health professional about skin concerns.

## Try the demo

1. Use a current browser with WebAssembly support. Wait for **Model v2 ready**. The first load downloads about 10 MB.
2. Choose **Try test chart** and **Check quality** to test the app without using a photograph. The chart only checks image quality.
3. To run the model, use an approved, de-identified study reference. Center the skin detail in the square and keep labels and borders outside it. Confirm the reference and select **Analyze image**. Optional AI visual notes download about 70 MB on first use. You can turn them off before analysis.
4. Use **Save result** for JSON or **Session log → Export CSV** for a table. Keep exports private. Refreshing the page clears the session.

GitHub Pages serves the app and model files and can log requests for them. The app processes images on your device. It sends no photographs, results or session records to a server. Do not use patient photos.

## How to interpret the output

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
