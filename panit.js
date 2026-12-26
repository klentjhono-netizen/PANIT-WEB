'use strict';
const labels={
  "en": {
    "capture": "Capture",
    "log": "Session log",
    "guide": "How to use",
    "heading": "Skin pattern check",
    "intro": "The CNN was fine-tuned only on images labeled healthy skin or psoriasis.",
    "connecting": "Loading model…",
    "ready": "Model ready",
    "qualityOnly": "Image quality only",
    "off": "Camera off",
    "rear": "Rear camera",
    "front": "Front camera",
    "flip": "Switch camera",
    "viewfinder": "Camera preview",
    "processing": "Checking image…",
    "affirm": "This is an approved research reference with no personal details. I’m not using it for a diagnosis.",
    "open": "Open camera",
    "upload": "Upload image",
    "snap": "Take photo",
    "run": "Analyze image",
    "new": "New capture",
    "retake": "Retake",
    "export": "Save result",
    "types": "JPG, PNG or WebP · Up to 12 MB",
    "chart": "Try test chart",
    "setup": "Capture setup",
    "free": "Freehand",
    "hood": "Housing",
    "before": "Before you capture",
    "print": "Use a printed reference",
    "printTip": "Place a matte print on a flat surface. Avoid personal photos.",
    "center": "Center a skin detail",
    "centerTip": "Center the skin detail. Keep borders, text and scale bars out of the whole photo.",
    "lighting": "Check the lighting",
    "lightingTip": "Use even light without shadows or glare. Keep the flash off.",
    "hoodCenter": "Align the rear camera. Keep only skin inside the center square.",
    "hoodLight": "Use the diffused LED ring. Keep the flash off and the zoom at 1×.",
    "privacy": "Images stay on this device.",
    "safety": "For research use only.",
    "notice": "PANIT cannot diagnose or rule out a skin condition.",
    "prototype": "Research prototype",
    "review": "Quality thresholds and translations await review.",
    "data": "Image handling",
    "dataBody": "GitHub Pages serves the app and may log file requests. Photos and screening results are processed in this tab. The optional contact form runs separately and opens only when you follow its link.",
    "session": "This tab keeps measurements until you refresh or close it. No photos are included.",
    "clear": "Clear log",
    "csv": "Export CSV",
    "clearAsk": "Clear this session log?",
    "clearInfo": "All measurements in this tab will be removed.",
    "cancel": "Cancel",
    "empty": "No captures yet",
    "emptyBody": "Analyze a reference or try the test chart to see results here.",
    "invalid": "Choose a single JPG, PNG or WebP from 48 pixels per side up to 20 megapixels.",
    "tooLarge": "Choose an image smaller than 12 MB.",
    "failed": "Analysis failed. Try a smaller image or reload this page.",
    "noCamera": "Allow camera access in your browser, or use Upload image to choose a saved photo.",
    "preview": "Image preview",
    "reviewImage": "Review image",
    "reviewTip": "Keep one skin detail in focus and remove text or borders from the whole frame.",
    "chartTitle": "Test chart",
    "chartTip": "This chart tests the quality checks only. The classifier and visual notes stay off.",
    "check": "Check quality",
    "result": "Analysis result",
    "resultTip": "This research comparison cannot tell you whether a spot is safe.",
    "modelOutput": "Research pattern match",
    "passed": "Quality checks passed",
    "chartOnly": "Test chart only. No classification or AI description was requested.",
    "noModel": "No calibrated model is available.",
    "retry": "Retake requested",
    "blocked": "No classification or description was run.",
    "blur": "Hold steady and refocus.",
    "dark": "Increase the light evenly.",
    "glare": "Reduce glare or excess light.",
    "frame": "Center the reference and fill the frame.",
    "patch": "Include the gray patch at the lower right.",
    "technical": "Quality measurements",
    "provisional": "Quality limits are provisional.",
    "sharpness": "Sharpness",
    "brightness": "Mean brightness",
    "under": "Underexposed",
    "over": "Overexposed",
    "uniformity_cv": "Brightness variation (CV)",
    "framing": "Central detail",
    "patchMetric": "Gray patch estimate",
    "notes": "AI-generated visual notes",
    "reviewNotes": "May contain errors. Expert review is required.",
    "noVlm": "Visual description unavailable.",
    "color": "Color",
    "texture": "Texture",
    "scaling": "Scaling",
    "border": "Border",
    "distribution": "Distribution",
    "unclear": "Not assessable",
    "pink": "Pink or red areas",
    "brown": "Brown or tan areas",
    "light": "Pale or whitish areas",
    "mixed": "Contrasting colors",
    "smooth": "Smooth surface",
    "rough": "Uneven surface",
    "flakes": "Visible white flakes",
    "noFlakes": "No obvious flakes",
    "sharpEdge": "Distinct edge",
    "softEdge": "Diffuse edge",
    "one": "One local area",
    "many": "Scattered areas",
    "even": "Even appearance",
    "fieldHint": "The square guides focus. PANIT compares the full photo and a closer view.",
    "focus_ratio": "Relative focus",
    "bias": "If a spot is new, changing, bleeding or concerning, seek prompt medical care. Do not wait for another photo.",
    "unavailable": "Model unavailable",
    "loadError": "Model download failed. Check your connection and use a recent browser with WebAssembly enabled.",
    "credit": "Sources and licenses",
    "rights": "For noncommercial research. The app includes a trained model and no source photos.",
    "reload": "Reload page",
    "optNotes": "Add optional AI visual notes for matches (about 70 MB).",
    "loadingNotes": "Loading visual notes…",
    "guideTitle": "How to use PANIT",
    "guideIntro": "Use approved research references without identifying details. Never upload personal or patient photos.",
    "goCapture": "Go to Capture",
    "prepareTitle": "Set up your reference",
    "prepareBody": "On {capture}, wait for {ready}. Choose {free} if you hold the phone or {hood} if you use the fixed mount. Lay the print flat in even light and turn off the flash.",
    "imageTitle": "Take or upload a photo",
    "imageBody": "Select {open} or {upload}. Review {choices} and select {continue} if you agree. Center one skin detail with no labels or borders in the photo. Use {snap} or choose a JPG, PNG or WebP up to 12 MB.",
    "analyzeTitle": "Check the image",
    "analyzeBody": "Check the focus. Choose {retake} if needed. Confirm you have an approved reference and select {run}.",
    "readTitle": "Read the result",
    "readBody": "A match opens a {heatMap}. Switch it off to see the original, or adjust {intensity}. {not_detected} means the photo failed a quality check or neither pattern matched reliably.",
    "saveTitle": "Save your results",
    "saveBody": "Use {export} to download one result as JSON. For all results, open {log} and select {csv} before you refresh or close the tab.",
    "practiceTitle": "Practice without a photo",
    "practiceBody": "Open the test chart, then select {check}. This tests image quality only. It won’t give a skin label.",
    "meaningTitle": "What the labels mean",
    "meaningBody": "{psoriasis} and {healthy_skin} describe resemblance to labeled photos. Both views must agree and pass strict checks. PANIT often misses real examples and can still mislabel unrelated photos.",
    "meaningLimit": "A Healthy skin or Not detected result can miss a skin condition. Seek medical advice about any concerning change.",
    "aboutModel": "Model and privacy details",
    "qualityPass": "The photo passed the technical checks for focus, lighting and framing.",
    "optIn": "The CNN compares the full photo and a center crop. It learned from 320 healthy skin and 380 psoriasis examples. A separate filter trained on a wider range of images can withhold a match. The original labels were not independently verified.",
    "psoriasis": "Psoriasis",
    "healthy_skin": "Healthy skin",
    "not_detected": "Not detected",
    "normalExplain": "This resembles photos labeled as normal. Healthy skin is a research label. You could still have a skin condition.",
    "psoriasisExplain": "The photo resembles psoriasis examples. Other conditions can look similar.",
    "abstained": "PANIT could not match either pattern reliably. It can miss psoriasis. This result does not mean the skin is healthy.",
    "qualityFail": "Image quality prevented a reliable comparison. No skin assessment was made.",
    "shape": "Use at least 96 pixels on each side and avoid very narrow photos.",
    "heatMap": "Heat map",
    "intensity": "Opacity",
    "less": "Lower",
    "more": "Higher",
    "mapNote": "Warmer colors show where the CNN found stronger support for this match. The map is approximate. It cannot locate disease or measure severity.",
    "standalone": "This file processes images on your device. Refreshing the page clears the log.",
    "evidenceTitle": "How often PANIT matched",
    "evidence": "In a browser test, PANIT matched 23 of 110 psoriasis examples and 59 of 107 healthy skin examples. It returned Not detected for 832 of 836 other images, including 262 that failed quality checks. It incorrectly labeled 4 as Psoriasis.",
    "evidenceLimit": "PANIT missed all 17 psoriasis examples in a separate photo collection. Results may vary across cameras and browsers. Do not use PANIT to decide whether to seek care.",
    "choices": "Consent & privacy",
    "reviewConsent": "Review consent",
    "detailsLink": "Optional details",
    "inactiveChoice": "Review the terms before using a photo. Personal details are optional.",
    "activeChoice": "Consent is active for this tab. You can withdraw at any time.",
    "consentLead": "Review how PANIT uses your image before opening the camera or choosing a file.",
    "research": "For research references only",
    "researchBody": "Use only approved images without identifying details. PANIT missed most psoriasis examples in testing. No result can confirm healthy skin or diagnose a condition.",
    "onDevice": "Your photo stays on this device",
    "deviceBody": "Your browser processes the image. The session log holds results until you clear it, withdraw or reload. Saved downloads remain on your device.",
    "optional": "Optional study contact for adults",
    "optionalBody": "A separate form lets you share a nickname, age range or email with the study owner. It encrypts those details and excludes photos and results. You can skip it.",
    "agree": "I agree to local image processing for this research session. I understand the limits of the results.",
    "decline": "Cancel",
    "continue": "Continue",
    "closeChoice": "Done",
    "withdraw": "Withdraw & clear",
    "withdrawHint": "Withdrawing clears this photo and session log. To delete optional details already sent, use the private deletion code in the separate form.",
    "offlineBody": "Images and results stay on this device. The optional contact link opens a separate form online."
  },
  "fil": {
    "capture": "Kunan",
    "log": "Tala ng sesyon",
    "guide": "Paano gamitin",
    "heading": "Pagsuri ng anyo ng balat",
    "intro": "Mga larawang may label na malusog na balat o psoriasis lamang ang ginamit sa karagdagang pagsasanay ng CNN.",
    "connecting": "Inihahanda ang modelo…",
    "ready": "Handa ang modelo",
    "qualityOnly": "Kalidad lang ng larawan",
    "off": "Patay ang kamera",
    "rear": "Kamera sa likod",
    "front": "Kamera sa harap",
    "flip": "Lumipat ng kamera",
    "viewfinder": "Tanaw ng kamera",
    "processing": "Sinusuri ang larawan…",
    "affirm": "Aprubado ang larawang ito para sa pag-aaral. Wala itong personal na detalye. Hindi ito para sa diagnosis.",
    "open": "Buksan ang kamera",
    "upload": "Mag-upload",
    "snap": "Kunan",
    "run": "Suriin ang larawan",
    "new": "Bagong kuha",
    "retake": "Ulitin",
    "export": "I-save ang resulta",
    "types": "JPG, PNG o WebP · Hanggang 12 MB",
    "chart": "Subukan ang tsart",
    "setup": "Paraang gagamitin",
    "free": "Hawak-kamay",
    "hood": "May housing",
    "before": "Bago kumuha",
    "print": "Gumamit ng nakalimbag na larawan",
    "printTip": "Ilatag ang larawang walang kintab. Iwasan ang personal na litrato.",
    "center": "Igitna ang bahagi ng balat",
    "centerTip": "Igitna ang balat. Alisin ang teksto, gilid at panukat sa buong larawan.",
    "lighting": "Suriin ang ilaw",
    "lightingTip": "Gumamit ng pantay na ilaw. Iwasan ang anino at silaw. Patayin ang flash.",
    "hoodCenter": "Itapat ang likurang kamera. Balat lang ang isama sa gitnang parisukat.",
    "hoodLight": "Gamitin ang LED ring na may diffuser. Patayin ang flash at gamitin ang 1× zoom.",
    "privacy": "Nananatili sa device na ito ang mga larawan.",
    "safety": "Para lamang sa pananaliksik.",
    "notice": "Hindi kayang tiyakin ng PANIT kung may kondisyon sa balat o wala.",
    "prototype": "Prototipong pananaliksik",
    "review": "Susuriin pa ang mga pamantayan at salin.",
    "data": "Paghawak ng larawan",
    "dataBody": "Nasa GitHub Pages ang app at maaaring maitala ang pagkuha ng mga file. Dito lang sinusuri ang larawan at resulta. Hiwalay ang opsyonal na form.",
    "session": "Nasa tab na ito ang sukat hanggang i-refresh o isara ito. Walang larawan sa tala.",
    "clear": "Burahin ang tala",
    "csv": "I-export ang CSV",
    "clearAsk": "Burahin ang mga tala?",
    "clearInfo": "Mabubura ang lahat ng sukat sa tab na ito.",
    "cancel": "Kanselahin",
    "empty": "Wala pang kuha",
    "emptyBody": "Suriin ang larawan o subukan ang tsart para makita ang mga resulta rito.",
    "invalid": "Pumili ng JPG, PNG o WebP na 48 pixel o higit pa bawat gilid, hanggang 20 megapixel.",
    "tooLarge": "Pumili ng larawang mas maliit sa 12 MB.",
    "failed": "Hindi masuri. Subukan ang mas maliit na larawan o i-reload ang pahina.",
    "noCamera": "Pahintulutan ang kamera sa browser o pumili ng larawan gamit ang Mag-upload.",
    "preview": "Tanaw ng larawan",
    "reviewImage": "Tingnan ang larawan",
    "reviewTip": "Ituon sa isang bahagi ng balat. Alisin ang teksto at mga gilid.",
    "chartTitle": "Tsart ng pagsubok",
    "chartTip": "Para sa kalidad lang ang tsart. Walang pag-uuri o paglalarawan.",
    "check": "Suriin ang kalidad",
    "result": "Resulta ng pagsusuri",
    "resultTip": "Hindi nito masasabi kung ligtas ang isang batik.",
    "modelOutput": "Paghahambing sa pag-aaral",
    "passed": "Pumasa sa kalidad",
    "chartOnly": "Tsart lang. Walang pag-uuri o paglalarawan ng AI.",
    "noModel": "Walang nakahandang modelo.",
    "retry": "Kunan muli",
    "blocked": "Walang ginawang pag-uuri o paglalarawan.",
    "blur": "Huwag igalaw at ayusin ang pokus.",
    "dark": "Dagdagan nang pantay ang ilaw.",
    "glare": "Bawasan ang silaw o sobrang ilaw.",
    "frame": "Igitna at punuin ang kuwadro.",
    "patch": "Isama ang abong marka sa kanang ibaba.",
    "technical": "Mga sukat ng kalidad",
    "provisional": "Pansamantala ang mga limitasyon ng kalidad.",
    "sharpness": "Linaw",
    "brightness": "Karaniwang liwanag",
    "under": "Masyadong madilim",
    "over": "Sobrang liwanag",
    "uniformity_cv": "Pagkakaiba sa liwanag (CV)",
    "framing": "Detalye sa gitna",
    "patchMetric": "Tantiya ng abong marka",
    "notes": "Paglalarawan ng AI",
    "reviewNotes": "Maaaring may mali. Kailangan ng pagsusuri ng eksperto.",
    "noVlm": "Hindi magagamit ang paglalarawan.",
    "color": "Kulay",
    "texture": "Tekstura",
    "scaling": "Pagbabalat",
    "border": "Gilid",
    "distribution": "Pagkakakalat",
    "unclear": "Hindi masuri",
    "pink": "Mga bahaging rosas o pula",
    "brown": "Mga bahaging kayumanggi",
    "light": "Mga bahaging maputla o maputi",
    "mixed": "Magkakaibang kulay",
    "smooth": "Makinis na ibabaw",
    "rough": "Magaspang na ibabaw",
    "flakes": "May puting kaliskis",
    "noFlakes": "Walang malinaw na kaliskis",
    "sharpEdge": "Malinaw na gilid",
    "softEdge": "Malabong gilid",
    "one": "Isang bahagi",
    "many": "Hiwa-hiwalay na bahagi",
    "even": "Pantay na anyo",
    "fieldHint": "Gabay sa pagtuon ang parisukat. Inihahambing ang buong larawan at ang mas malapit na tanaw.",
    "focus_ratio": "Relatibong linaw",
    "bias": "Kung may bago, nagbabago, dumudugo o nakakabahalang batik sa balat, magpatingin agad sa doktor. Huwag maghintay ng panibagong kuha.",
    "unavailable": "Hindi magamit ang modelo",
    "loadError": "Hindi ma-download ang modelo. Tingnan ang koneksyon at gumamit ng bagong browser na may WebAssembly.",
    "credit": "Mga sanggunian at lisensiya",
    "rights": "Para sa di-komersiyal na pananaliksik. Kasama ang modelo at walang orihinal na larawan.",
    "reload": "I-reload ang pahina",
    "optNotes": "Isama ang paglalarawan ng AI kapag may tugma (mga 70 MB).",
    "loadingNotes": "Inihahanda ang paglalarawan…",
    "guideTitle": "Paano gamitin ang PANIT",
    "guideIntro": "Gumamit lang ng aprubadong sanggunian. Huwag mag-upload ng personal na larawan o larawan ng pasyente.",
    "goCapture": "Pumunta sa Kunan",
    "prepareTitle": "Ihanda ang reperensiya",
    "prepareBody": "Sa {capture}, hintaying lumabas ang {ready}. Piliin ang {free} kung hawak mo ang telepono o {hood} kung nakakabit ito sa patungan. Ilatag ang nakaimprentang larawan sa pantay na liwanag at patayin ang flash.",
    "imageTitle": "Kumuha o mag-upload ng litrato",
    "imageBody": "Piliin ang {open} o {upload}. Basahin ang {choices} at piliin ang {continue} kung sumasang-ayon. Igitna ang balat. Gamitin ang {snap} o pumili ng JPG, PNG o WebP hanggang 12 MB.",
    "analyzeTitle": "Suriin ang larawan",
    "analyzeBody": "Suriin ang linaw. Piliin ang {retake} kung kailangan. Kumpirmahing aprubado ang larawan at piliin ang {run}.",
    "readTitle": "Basahin ang resulta",
    "readBody": "Kapag may tugma, lalabas ang {heatMap}. Patayin ito para makita ang orihinal o baguhin ang {intensity}. Ang {not_detected} ay dahil sa kalidad ng larawan o kakulangan ng tugma.",
    "saveTitle": "I-save ang mga resulta",
    "saveBody": "Piliin ang {export} para i-download ang isang resulta bilang JSON. Para sa lahat ng resulta, buksan ang {log} at piliin ang {csv} bago i-refresh o isara ang tab.",
    "practiceTitle": "Magsanay nang walang litrato",
    "practiceBody": "Buksan ang tsart at piliin ang {check}. Kalidad lang ng larawan ang susuriin. Walang ibibigay na label para sa balat.",
    "meaningTitle": "Kahulugan ng mga label",
    "meaningBody": "Ang {psoriasis} at {healthy_skin} ay pagkakahawig lang sa mga halimbawa. Dapat magtugma ang dalawang tanaw. Maaaring may makaligtaan o maling label.",
    "meaningLimit": "Maaaring may kondisyon sa balat kahit Malusog na balat o Walang natukoy ang resulta. Magpatingin kung may pagbabago na ikinababahala mo.",
    "aboutModel": "Modelo at pagkapribado",
    "qualityPass": "Pumasa ang larawan sa pagsusuri ng linaw, ilaw at pagkakaayos sa kuha.",
    "optIn": "Sinusuri ng CNN ang buong larawan at ang gitna nito. Gumamit ito ng 320 halimbawa ng malusog na balat at 380 ng psoriasis. Maaaring pigilan ng hiwalay na filter ang pagbibigay ng label. Sinanay ito sa mas maraming uri ng larawan. Hindi hiwalay na napatunayan ang mga label.",
    "psoriasis": "Psoriasis",
    "healthy_skin": "Malusog na balat",
    "not_detected": "Walang natukoy",
    "normalExplain": "Kahawig ito ng larawang may label na normal. Maaaring may kondisyon pa rin sa balat.",
    "psoriasisExplain": "Kahawig ito ng mga halimbawa ng psoriasis. Maaaring magkamukha ang iba’t ibang kondisyon.",
    "abstained": "Walang sapat na tugma. Maaaring hindi matukoy ang psoriasis. Hindi nito tinitiyak na malusog ang balat.",
    "qualityFail": "Hindi sapat ang kalidad ng larawan para sa paghahambing. Hindi nasuri ang balat.",
    "shape": "Gumamit ng hindi bababa sa 96 pixel sa bawat gilid. Iwasan ang masyadong makitid na larawan.",
    "heatMap": "Heat map",
    "intensity": "Lakas ng kulay",
    "less": "Mas mababa",
    "more": "Mas mataas",
    "mapNote": "Mas mainit na kulay ang tanda ng mas malakas na tugma sa CNN. Tantiya lang ang mapa. Hindi nito matutukoy ang lokasyon o tindi ng sakit.",
    "standalone": "Sa device na ito sinusuri ang mga larawan. Mabubura ang tala kapag ni-refresh ang pahina.",
    "evidenceTitle": "Mga resulta ng pagsubok",
    "evidence": "Sa pagsubok sa browser, tumugma ang 23 sa 110 halimbawa ng psoriasis at 59 sa 107 halimbawa ng malusog na balat. Walang natukoy sa 832 sa 836 iba pang larawan, kabilang ang 262 na hindi pumasa sa kalidad. Maling nabigyan ng label na Psoriasis ang 4 na larawan.",
    "evidenceLimit": "Hindi natukoy ang lahat ng 17 halimbawa ng psoriasis sa hiwalay na pagsusuri. Maaaring mag-iba ang resulta sa ibang kamera o browser. Huwag ibatay dito ang desisyong magpatingin.",
    "choices": "Pahintulot at privacy",
    "reviewConsent": "Tingnan ang pahintulot",
    "detailsLink": "Opsyonal na detalye",
    "inactiveChoice": "Basahin ang mga tuntunin bago gumamit ng larawan. Opsyonal ang personal na detalye.",
    "activeChoice": "May pahintulot sa tab na ito. Maaari mo itong bawiin anumang oras.",
    "consentLead": "Basahin kung paano gagamitin ang larawan bago magbukas ng camera o pumili ng file.",
    "research": "Para lang sa pag-aaral",
    "researchBody": "Gumamit lamang ng aprubadong larawan na walang pagkakakilanlan. Hindi natukoy ng PANIT ang karamihan ng mga halimbawa ng psoriasis. Hindi nito matitiyak kung malusog ang balat o may sakit.",
    "onDevice": "Sa device lang ang larawan",
    "deviceBody": "Sa browser sinusuri ang larawan. Mananatili ang tala hanggang burahin, bawiin ang pahintulot o i-reload ang pahina. Mananatili ang mga na-download na file.",
    "optional": "Opsyonal na pakikipag-ugnayan para sa 18 pataas",
    "optionalBody": "Maaari mong ibahagi ang palayaw, saklaw ng edad o email sa may-ari sa hiwalay na form sa Ingles. Naka-encrypt ang detalye. Hindi kasama ang larawan o resulta. Maaari itong laktawan.",
    "agree": "Pumapayag ako na suriin ng device ang larawan para sa sesyong ito. Nauunawaan ko ang limitasyon ng resulta.",
    "decline": "Kanselahin",
    "continue": "Magpatuloy",
    "closeChoice": "Tapos na",
    "withdraw": "Bawiin at burahin",
    "withdrawHint": "Mabubura ang larawan at tala kapag binawi ang pahintulot. Gamitin ang pribadong code sa hiwalay na form para burahin ang ipinadalang detalye.",
    "offlineBody": "Nananatili sa device ang larawan at resulta. Kailangan ng internet para sa hiwalay na form."
  },
  "ceb": {
    "capture": "Kuha",
    "log": "Talaan sa sesyon",
    "guide": "Unsaon paggamit",
    "heading": "Pagsusi sa hitsura sa panit",
    "intro": "Mga hulagway lang nga may label nga himsog nga panit o psoriasis ang gigamit sa dugang nga pagbansay sa CNN.",
    "connecting": "Giandam ang modelo…",
    "ready": "Andam ang modelo",
    "qualityOnly": "Kalidad ra sa hulagway",
    "off": "Naka-off ang kamera",
    "rear": "Kamera sa likod",
    "front": "Kamera sa atubangan",
    "flip": "Ilisi ang kamera",
    "viewfinder": "Tan-aw sa kamera",
    "processing": "Gisusi ang hulagway…",
    "affirm": "Gitugotan kini sa pagtuon ug walay personal nga detalye. Dili kini alang sa pagdayagnos.",
    "open": "Ablihi ang kamera",
    "upload": "I-upload",
    "snap": "Kuhaa",
    "run": "Susihon ang hulagway",
    "new": "Bag-ong kuha",
    "retake": "Kuhaa pag-usab",
    "export": "I-save ang resulta",
    "types": "JPG, PNG o WebP · Hangtod 12 MB",
    "chart": "Sulayi ang tsart",
    "setup": "Paagi sa pagkuha",
    "free": "Kinamot",
    "hood": "May housing",
    "before": "Sa dili pa mokuha",
    "print": "Paggamit og giimprentang hulagway",
    "printTip": "Ibutang ang dili sinaw nga hulagway sa patag nga lamesa. Likayi ang personal nga litrato.",
    "center": "Isentro ang detalye sa panit",
    "centerTip": "Isentro ang panit. Likayi ang teksto, utlanan ug sukdanan sa tibuok hulagway.",
    "lighting": "Susiha ang kahayag",
    "lightingTip": "Gamit og patas nga suga. Likayi ang landong ug silaw. Palonga ang flash.",
    "hoodCenter": "Ipahiangay ang likod nga kamera. Panit lang ang ibutang sa tunga nga kwadro.",
    "hoodLight": "Gamita ang LED ring nga may diffuser. Palonga ang flash ug ipabilin sa 1× ang zoom.",
    "privacy": "Sa kini nga device ra ang mga hulagway.",
    "safety": "Alang lang sa panukiduki.",
    "notice": "Dili matino sa PANIT kon aduna bay kondisyon sa panit o wala.",
    "prototype": "Prototipo sa panukiduki",
    "review": "Susihon pa ang mga sukdanan ug hubad.",
    "data": "Pagdumala sa hulagway",
    "dataBody": "Ang GitHub Pages mahimong motala sa pagkuha sa file. Niining tab lang ang hulagway ug resulta. Lahi ang opsyonal nga porma.",
    "session": "Magpabilin sa tab ang sukod hangtod i-refresh o sirad-an. Walay litrato sa talaan.",
    "clear": "Hawani ang talaan",
    "csv": "I-export ang CSV",
    "clearAsk": "Papason ang talaan?",
    "clearInfo": "Mapapas ang tanang sukod sa tab.",
    "cancel": "Kanselahon",
    "empty": "Wala pay kuha",
    "emptyBody": "Susihon ang hulagway o sulayi ang tsart aron makita ang resulta dinhi.",
    "invalid": "Pilia ang JPG, PNG o WebP nga 48 pixel pataas kada kilid, hangtod 20 megapixel.",
    "tooLarge": "Pilia ang hulagway nga ubos sa 12 MB.",
    "failed": "Dili masusi. Sulayi ang mas gamay nga hulagway o i-reload ang panid.",
    "noCamera": "Tugoti ang kamera sa browser o pagpili og hulagway gamit ang Pag-upload.",
    "preview": "Tan-aw sa hulagway",
    "reviewImage": "Tan-awa ang hulagway",
    "reviewTip": "Itutok sa usa ka bahin sa panit. Kuhaa ang teksto ug mga utlanan.",
    "chartTitle": "Tsart sa pagsulay",
    "chartTip": "Alang sa kalidad lang ang tsart. Walay pagklase o paghulagway.",
    "check": "Susihon ang kalidad",
    "result": "Resulta sa pagsusi",
    "resultTip": "Dili niini masulti kon luwas ang usa ka marka.",
    "modelOutput": "Pagtandi sa pagtuon",
    "passed": "Napasar sa kalidad",
    "chartOnly": "Tsart lang. Walay pagklase o paghulagway sa AI.",
    "noModel": "Walay andam nga modelo.",
    "retry": "Kuhaa pag-usab",
    "blocked": "Walay pagklase o paghulagway nga gihimo.",
    "blur": "Hupti nga lig-on ug ipokus pag-usab.",
    "dark": "Dugangi ang patas nga suga.",
    "glare": "Pamenosi ang silaw o sobra nga suga.",
    "frame": "Isentro ug pun-a ang kuwadro.",
    "patch": "Iapil ang abohon nga marka sa ubos sa tuo.",
    "technical": "Mga sukod sa kalidad",
    "provisional": "Pasiuna pa ang mga sukdanan sa kalidad.",
    "sharpness": "Katin-aw",
    "brightness": "Kasagarang kahayag",
    "under": "Ngitngit kaayo",
    "over": "Hayag kaayo",
    "uniformity_cv": "Kalainan sa kahayag (CV)",
    "framing": "Detalye sa tunga",
    "patchMetric": "Banabana sa abohon nga marka",
    "notes": "Paghulagway sa AI",
    "reviewNotes": "Mahimong sayop. Kinahanglan susihon sa eksperto.",
    "noVlm": "Dili magamit ang paghulagway.",
    "color": "Kolor",
    "texture": "Tekstura",
    "scaling": "Pagpanghingbis",
    "border": "Utlanan",
    "distribution": "Pagkatag",
    "unclear": "Dili masusi",
    "pink": "Mga bahing rosas o pula",
    "brown": "Mga bahing kapehon",
    "light": "Mga bahing luspad o puti",
    "mixed": "Nagkalainlaing kolor",
    "smooth": "Hamis nga nawong",
    "rough": "Gansangon nga nawong",
    "flakes": "May puti nga mga hingbis",
    "noFlakes": "Walay klarong hingbis",
    "sharpEdge": "Klaro nga utlanan",
    "softEdge": "Hanap nga utlanan",
    "one": "Usa ka bahin",
    "many": "Nagkatag nga mga bahin",
    "even": "Patas nga panagway",
    "fieldHint": "Giya sa pagpunting ang kwadrado. Itandi ang tibuok hulagway ug ang duol nga tan-aw.",
    "focus_ratio": "Relatibong katin-aw",
    "bias": "Kon adunay bag-o, nag-usab, nagdugo o gikabalak-an nga marka sa panit, pakonsulta dayon sa doktor. Ayaw paghulat sa sunod nga kuha.",
    "unavailable": "Dili magamit ang modelo",
    "loadError": "Napakyas ang pag-download sa modelo. Susiha ang koneksyon ug gamita ang bag-ong browser nga may WebAssembly.",
    "credit": "Mga tinubdan ug lisensiya",
    "rights": "Alang sa dili komersiyal nga panukiduki. Apil ang modelo ug walay orihinal nga mga litrato.",
    "reload": "I-reload ang panid",
    "optNotes": "Iapil ang paghulagway sa AI kon adunay tugma (mga 70 MB).",
    "loadingNotes": "Giandam ang paghulagway…",
    "guideTitle": "Unsaon paggamit sa PANIT",
    "guideIntro": "Gamita lang ang gitugot nga reperensiya. Ayaw pag-upload og personal nga hulagway o hulagway sa pasyente.",
    "goCapture": "Adto sa Kuha",
    "prepareTitle": "Andama ang reperensiya",
    "prepareBody": "Sa {capture}, hulata nga makita ang {ready}. Pilia ang {free} kon nagkupot ka sa telepono o {hood} kon naa kini sa patunganan. Ipatag ang giimprentang hulagway sa patas nga kahayag ug palonga ang flash.",
    "imageTitle": "Pagkuha o pag-upload og litrato",
    "imageBody": "Pilia ang {open} o {upload}. Basaha ang {choices} ug pilia ang {continue} kon mouyon ka. Isentro ang panit. Pilia ang {snap} o pilia ang JPG, PNG o WebP hangtod 12 MB.",
    "analyzeTitle": "Susiha ang hulagway",
    "analyzeBody": "Susiha ang katin-aw. Pilia ang {retake} kon kinahanglan. Pamatuod nga gitugot ang hulagway ug pilia ang {run}.",
    "readTitle": "Basaha ang resulta",
    "readBody": "Kon adunay tugma, makita ang {heatMap}. Palonga kini aron makita ang orihinal o usba ang {intensity}. Ang {not_detected} mahimong tungod sa kalidad o kakulang sa tugma.",
    "saveTitle": "I-save ang mga resulta",
    "saveBody": "Pilia ang {export} aron ma-download ang usa ka resulta isip JSON. Para sa tanang resulta, ablihi ang {log} ug pilia ang {csv} sa dili pa i-refresh o sirad-an ang tab.",
    "practiceTitle": "Pagpraktis nga walay litrato",
    "practiceBody": "Ablihi ang tsart ug pilia ang {check}. Kalidad ra sa hulagway ang susihon. Walay ihatag nga label sa panit.",
    "meaningTitle": "Kahulogan sa mga label",
    "meaningBody": "Ang {psoriasis} ug {healthy_skin} nagpasabot lang og pagkapareho sa pananglitan. Kinahanglang magkauyon ang duha ka tan-aw. Posible ang masayop o adunay malaktawan.",
    "meaningLimit": "Mahimong adunay kondisyon bisan pa og himsog nga panit o walay nakit-an ang resulta. Pagpakonsulta sa doktor kon may kausaban nga nakapabalaka nimo.",
    "aboutModel": "Modelo ug pagkapribado",
    "qualityPass": "Nakapasa ang hulagway sa pagsusi sa katin-aw, kahayag ug pagkaposisyon.",
    "optIn": "Susihon sa CNN ang tibuok hulagway ug ang tunga niini. Gibansay kini sa 320 ka pananglitan sa himsog nga panit ug 380 sa psoriasis. Ang laing filter nga gibansay sa lainlaing klase sa hulagway mahimong mopugong sa paghatag og label. Wala mapamatud-i sa laing pagsusi ang mga label.",
    "psoriasis": "Psoriasis",
    "healthy_skin": "Himsog nga panit",
    "not_detected": "Walay nakita",
    "normalExplain": "Susama kini sa mga hulagway nga gimarkahang normal. Posible gihapon ang sakit sa panit.",
    "psoriasisExplain": "Susama kini sa mga pananglitan sa psoriasis. Mahimong pareho ang hitsura sa ubang kondisyon.",
    "abstained": "Walay kasaligang tugma. Posibleng wala makit-i ang psoriasis. Dili kini pamatuod nga himsog ang panit.",
    "qualityFail": "Kulang ang kalidad sa hulagway para itandi. Wala masusi ang panit.",
    "shape": "Gamita ang labing menos 96 pixel matag kilid ug likayi ang pig-ot nga hulagway.",
    "heatMap": "Heat map",
    "intensity": "Kakusog sa kolor",
    "less": "Mas ubos",
    "more": "Mas taas",
    "mapNote": "Ang mas init nga kolor nagpakita og mas kusog nga tugma sa CNN. Banabana ra ang mapa. Dili niini matino ang lokasyon o kagrabe sa sakit.",
    "standalone": "Sa imong device gisusi ang mga hulagway. Mawala ang tala kon i-refresh ang panid.",
    "evidenceTitle": "Mga resulta sa pagsulay",
    "evidence": "Sa pagsulay sa browser, mitugma ang 23 sa 110 ka pananglitan sa psoriasis ug 59 sa 107 ka himsog nga panit. Walay nakit-an sa 832 sa 836 ka ubang hulagway, lakip ang 262 nga wala kapasar sa kalidad. Nasaypan og label nga Psoriasis ang 4 ka hulagway.",
    "evidenceLimit": "Wala makit-i ang tanang 17 ka pananglitan sa psoriasis sa laing pagsulay. Mahimong mausab ang resulta sa laing kamera o browser. Ayaw ibase niini ang desisyon kon magpakonsulta ka ba.",
    "choices": "Pagtugot ug pribasiya",
    "reviewConsent": "Tan-awa ang pagtugot",
    "detailsLink": "Opsyonal nga detalye",
    "inactiveChoice": "Basaha ang mga lagda una mogamit og hulagway. Opsyonal ang personal nga detalye.",
    "activeChoice": "Aktibo ang pagtugot dinhi sa tab. Mahimo nimong bawion bisan kanus-a.",
    "consentLead": "Basaha kon unsaon paggamit ang hulagway sa dili pa moabli sa camera o mopili og file.",
    "research": "Alang lang sa pagtuon",
    "researchBody": "Gamita lang ang gitugot nga hulagway nga walay ilhanan. Wala makita sa PANIT ang kadaghanan sa mga pananglitan sa psoriasis. Dili kini makatino kon himsog ang panit o adunay sakit.",
    "onDevice": "Anhi ra sa device ang hulagway",
    "deviceBody": "Sa browser ang pagsusi. Magpabilin ang tala hangtod papason, bawion ang pagtugot o i-reload. Magpabilin ang mga gi-download nga file.",
    "optional": "Opsyonal nga kontak para sa 18 pataas",
    "optionalBody": "Mahimong ipaambit ang angga, sakop sa edad o email sa tag-iya sa laing porma sa Ingles. Gi-encrypt ang detalye. Walay hulagway o resulta nga iapil. Mahimo kining laktawan.",
    "agree": "Mosugot ko sa pagsusi sa hulagway dinhi sa device alang niini nga sesyon. Nasabtan nako ang limitasyon sa resulta.",
    "decline": "Kansela",
    "continue": "Padayon",
    "closeChoice": "Human",
    "withdraw": "Bawion ug papason",
    "withdrawHint": "Mapapas ang hulagway ug tala kon bawion ang pagtugot. Gamita ang pribadong code sa porma aron mapapas ang gipadalang detalye.",
    "offlineBody": "Dinhi ra sa device ang hulagway ug resulta. Kinahanglan og internet sa laing porma."
  }
};
'use strict';
const $ = id => document.getElementById(id);
const show = (id, on) => { $(id).hidden = !on; };
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
let lang = 'en', step = 'idle', mode = 'C0', rear = true, stream = null, streamRequest = 0;
let chart = false, blob = null, url = null, error = '', result = null, statusData = null;
let records = [], seq = 0;
const t = key => labels[lang][key] || labels.en[key] || key;
const pct = n => (n*100).toFixed(2)+'%';
// Class activation mapping. Logits are GAP of signed 5 x 5 CAMs plus bias.
// Display only positive evidence, after projecting both views to their real fields.
let activeMap=null;
const heatCanvas=$('heatCanvas');
const heatBrush=heatCanvas.getContext('2d');
function mapAt(v,x,y){
  const u=Math.min(4,Math.max(0,x*5-.5)), w=Math.min(4,Math.max(0,y*5-.5));
  const i=Math.floor(u),j=Math.floor(w),dx=u-i,dy=w-j;
  const interp=row=>(1-dx)*v[row*5+i]+dx*v[row*5+Math.min(i+1,4)];
  return interp(j)*(1-dy)+interp(Math.min(j+1,4))*dy;
}
function makeMap(maps){
  const w=256,values=new Float32Array(w*w),rgba=heatBrush.createImageData(w,w);
  let hi=0,lo=Infinity;
  for(let j=0;j<w;j++)for(let i=0;i<w;i++){
    const x=(i+.5)/w,y=(j+.5)/w;
    let h=Math.max(0,mapAt(maps[0],x,y));
    if(x>.125&&x<.875&&y>.125&&y<.875){
      const cx=(x-.125)/.75,cy=(y-.125)/.75;
      const feather=Math.min(1,12*Math.min(cx,cy,1-cx,1-cy));
      h+=feather*Math.max(0,mapAt(maps[1],cx,cy));
    }
    values[j*w+i]=h;hi=Math.max(hi,h);lo=Math.min(lo,h);
  }
  if(!(hi>lo+1e-6))return false;
  const colors=[[46,85,222],[38,190,229],[249,223,75],[255,122,31],[229,33,72]];
  values.forEach((v,i)=>{
    const a=Math.max(0,Math.min(1,(v-lo)/(hi-lo))),z=a*4,k=Math.min(3,Math.floor(z)),b=z-k;
    for(let c=0;c<3;c++)rgba.data[4*i+c]=Math.round((1-b)*colors[k][c]+b*colors[k+1][c]);
    rgba.data[4*i+3]=Math.round(255*Math.sqrt(a));
  });
  heatBrush.putImageData(rgba,0,0);
  return true;
}
function updateHeat(){
  const img=$('preview'),enabled=!!activeMap && step==='done' && !chart && !!img.naturalWidth;
  show('mapTools',enabled);
  const visible=enabled && $('showHeat').checked;
  show('heatCanvas',visible);show('mapScale',visible);
  $('intensity').disabled=!visible;
  $('opacity').textContent=$('intensity').value+'%';
  if(!visible)return;
  const s=Math.min(img.clientWidth/img.naturalWidth,img.clientHeight/img.naturalHeight);
  Object.assign(heatCanvas.style,{width:(img.naturalWidth*s)+'px',height:(img.naturalHeight*s)+'px',opacity:$('intensity').value/100});
}
function setMap(maps){
  heatBrush.clearRect(0,0,256,256);
  activeMap=maps&&makeMap(maps);
  $('showHeat').checked=!!activeMap;
  $('intensity').value=62;
  updateHeat();
}
$('showHeat').onchange=updateHeat;
$('intensity').oninput=updateHeat;
new ResizeObserver(updateHeat).observe($('view'));
let permitted=false,pendingAction=null,analysisId=0;
const consentDialog=$('consent');
function refreshChoice(){
  $('choiceState').textContent=t(permitted?'activeChoice':'inactiveChoice');
  $('choiceTitle').parentNode.parentNode.classList.toggle('accepted',permitted);
  $('agreeRow').hidden=permitted;
  $('agree').required=!permitted;
  $('withdrawHint').hidden=!permitted;
  $('decline').textContent=t(permitted?'withdraw':'decline');
  $('accept').textContent=t(permitted?'closeChoice':'continue');
  $('accept').disabled=!permitted&&!$('agree').checked;
}
function requestConsent(next){
  if(permitted&&next){next();return}
  pendingAction=next||null;
  $('agree').checked=false;refreshChoice();
  if(!consentDialog.open)consentDialog.showModal();
  consentDialog.scrollTop=0;
}
function clearSession(){
  ++analysisId;permitted=false;pendingAction=null;
  records=[];seq=0;
  if(consentDialog.open)consentDialog.close();
  $('agree').checked=false;
  $('results').replaceChildren();
  $('picker').value='';$('native').value='';
  discard();
}
$('reviewConsent').onclick=()=>requestConsent(null);
$('agree').onchange=refreshChoice;
$('decline').onclick=()=>{
  if(permitted)clearSession();
  else {pendingAction=null;consentDialog.close()}
};
consentDialog.addEventListener('cancel',()=>{pendingAction=null});
$('consentForm').onsubmit=e=>{
 e.preventDefault();
 if(!permitted&&!$('agree').checked)return;
 const action=pendingAction;pendingAction=null;permitted=true;
 consentDialog.close();refreshChoice();
 action?.();
};

function updateField(){
  const live=step==='live';
  const element=live?$('video'):$('preview');
  const w=live?element.videoWidth:element.naturalWidth;
  const h=live?element.videoHeight:element.naturalHeight;
  const usingCrop=!!(w&&h&&!chart&&(live||url)&&step!=='busy'&&step!=='done');
  show('roi',usingCrop); show('fieldHint',usingCrop);
  if(!usingCrop)return;
  const scale=Math.min(element.clientWidth/w,element.clientHeight/h);
  const d=Math.round(Math.min(w,h)*(statusData?.field_fraction||.60));
  $('roi').style.width=$('roi').style.height=(d*scale)+'px';
  $('roi').style.left=((element.clientWidth-w*scale)/2+Math.floor((w-d)/2)*scale)+'px';
  $('roi').style.top=((element.clientHeight-h*scale)/2+Math.floor((h-d)/2)*scale)+'px';
}
new ResizeObserver(updateField).observe($('view'));
$('preview').addEventListener('load',updateField);
$('video').addEventListener('resize',updateField);
const pair = (a,b) => '<div><dt>'+t(a)+'</dt><dd>'+b+'</dd></div>';
const setLabel = (id,key) => {const el=$(id).querySelector('span')||$(id); el.textContent=t(key);};
const outcome = r => r.outcome==='chart'?(r.issues.length?'retry':'passed'):r.outcome;
const caption = (r,language) => Object.entries(r.description?.features||{}).map(([k,v])=>labels[language][k]+' — '+labels[language][v]).join('. ');
// Insert the translated control names into the instructions as plain text.
function renderInstructions(){
  for(const paragraph of document.querySelectorAll('[data-instruction]')){
    const pieces=t(paragraph.dataset.instruction).split(/\{(\w+)\}/);
    paragraph.replaceChildren(...pieces.map((part,index)=>{
      if(index%2===0)return part;
      const label=document.createElement('strong');
      label.textContent=t(part);
      return label;
    }));
  }
}
function render(){
  if(document.documentElement.lang!==lang || !$('guide').querySelector('[data-instruction]').hasChildNodes())renderInstructions();
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  $('flip').setAttribute('aria-label',t('flip'));
  $('flip').title=t('flip');
  $('preview').alt=t('preview');
  const model = statusData?.model;
  setLabel('status',model?'ready':startupFailed?'unavailable':'connecting');
  $('status').classList.toggle('ready',!!model);
  $('params').textContent=model?model+' · '+t('optIn'):t(startupFailed?'unavailable':'connecting');
  const idle=step==='idle', live=step==='live', review=step==='review', busy=step==='busy', done=step==='done';
  const title=done?'result':(review||busy)?(chart?'chartTitle':'reviewImage'):'heading';
  const sub=done?(chart?'chartTip':'resultTip'):(review||busy)?(chart?'chartTip':'reviewTip'):'intro';
  setLabel('captureTitle',title);
  setLabel('subtitle',sub);
  setLabel('run',chart?'check':'run');
  setLabel('cameraState',idle?'off':live?(rear?'rear':'front'):(chart?'chartTitle':'preview'));
  setLabel('reset',live?'cancel':'retake');
  $('centerTip').textContent=t(mode==='C0'?'centerTip':'hoodCenter');
  $('lightingTip').textContent=t(mode==='C0'?'lightingTip':'hoodLight');
  $('free').setAttribute('aria-pressed',String(mode==='C0'));
  $('hood').setAttribute('aria-pressed',String(mode==='C1'));
  $('free').disabled=$('hood').disabled=busy;
  $('view').classList.toggle('live',live);
  show('art',idle); show('viewTag',idle); show('video',live); show('flip',live);
  show('preview',!!url); document.querySelector('.frame').hidden=!idle;updateField();
  show('guideChart',idle);
  show('camera',idle); show('upload',idle); show('fileinfo',idle);
  show('snap',live); show('run',review); show('reset',live||review);
  show('checkline',review&&!chart);
  $('run').disabled=!model||!(chart||$('reference').checked);
  show('loading',busy); show('actions',!busy);
  show('setup',!done); show('results',done); show('again',done); show('save',done);
  show('tryAgain',startupFailed);show('message',!!error||startupFailed); $('message').textContent=startupFailed?t('loadError'):error?t(error):'';
  if(done) renderResult();
  updateHeat();
  renderLog();refreshChoice();
}
function renderResult(){
  const r=result, failed=r.issues.length>0;
  $('results').classList.toggle('neutral',r.outcome==='not_detected');
  const abstain=r.outcome==='not_detected';
  let html='<div class="resultTitle">'+icon(abstain||failed?'triangle-alert':chart?'flask-conical':'layers')+t(chart?'chartTitle':'modelOutput')+'</div>';
  html+='<div class="outcome">'+t(outcome(r))+'</div>';
  const why=chart?(failed?'blocked':'chartOnly'):abstain?r.reason:r.outcome==='healthy_skin'?'normalExplain':'psoriasisExplain';
  html+='<p>'+t(why)+'</p>';
  if(failed)html+='<ul>'+r.issues.map(k=>'<li>'+t(k)+'</li>').join('')+'</ul>';
  if(!chart)html+='<p class="caution">'+t('notice')+' '+t('bias')+'</p>';
  html+='<hr><details '+(failed||chart?'open':'')+'><summary>'+t('technical')+'</summary><dl>';
  for(const key of ['focus_ratio','sharpness','brightness','under','over','uniformity_cv','framing','patch']){
    html+=pair(key==='patch'?'patchMetric':key,['focus_ratio','sharpness','brightness'].includes(key)?r.quality[key].toFixed(key==='focus_ratio'?4:2):pct(r.quality[key]));
  }
  html+='</dl></details>';
  if(r.gate==='provisional')html+='<p>'+t('provisional')+'</p>';
  if(r.task==='research_comparison' && r.description){
    html+='<hr><h3>'+t('notes')+'</h3><dl>';
    for(const key of ['color','texture','scaling','border','distribution'])html+=pair(key,t(r.description.features[key]));
    html+='</dl><p>'+t('reviewNotes')+'</p>';
  }else if(r.description_error)html+='<p>'+t('noVlm')+'</p>';
  $('results').innerHTML=html;
}
function renderLog(){
  const n=records.length;
  $('clear').disabled=$('csv').disabled=!n;
  show('count',!!n); $('count').textContent=n;
  if(!n){
    $('records').innerHTML='<div class="empty"><span class="tile">'+icon('history')+'</span><h2>'+t('empty')+'</h2><p>'+t('emptyBody')+'</p></div>';
    return;
  }
  $('records').innerHTML=records.slice().reverse().map(r=>'<div class="row"><span class="tile">'+icon(r.chart?'flask-conical':'scan')+'</span><div><strong>#'+r.id+' · '+t(outcome(r))+'</strong><p>'+t(r.chart?'chartTitle':r.mode==='C0'?'free':'hood')+' · PANIT'+'</p></div><button data-save="'+r.id+'" class="link">'+icon('download')+t('export')+'</button></div>').join('');
}
function stop(){
  ++streamRequest;
  stream?.getTracks().forEach(track=>track.stop());
  stream=null; $('video').srcObject=null;
}
function discard(){
  analysisId++;
  setMap(null);
  stop();
  $('preview').onerror=null;if(url)URL.revokeObjectURL(url);
  url=null; blob=null; chart=false; error=''; result=null; step='idle';
  if($('wantNotes'))$('wantNotes').checked=false;
  $('results').replaceChildren();
  $('preview').removeAttribute('src'); $('reference').checked=false;
  render();
}
function route(){
  const dest=['log','guide'].includes(location.hash.slice(1))?location.hash.slice(1):'capture';
  for(const page of ['capture','log','guide']){
    show(page,page===dest);
    const link=$('nav-'+page);
    if(page===dest)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  if(dest!=='capture' && step==='live')discard();
  if(dest!=='capture'&&consentDialog.open){pendingAction=null;consentDialog.close();}
  window.scrollTo(0,0);
}
function focusView(){
  if(location.hash==='#capture'||!location.hash){
    if(matchMedia('(max-width:800px)').matches)window.scrollTo(0,Math.max(0,$('captureTitle').getBoundingClientRect().top+scrollY-14));
  }
}
async function camera(){
  if(!permitted){requestConsent(camera);return}
  stop(); error='';
  const request=streamRequest;
  if(!navigator.mediaDevices?.getUserMedia){
    if(/Android|iPhone|iPad/i.test(navigator.userAgent))$('native').click();
    else {error='noCamera';render();}
    return;
  }
  try{
    const facing=rear?'environment':'user';
    const feed=await navigator.mediaDevices.getUserMedia({video:{facingMode:step==='live'?{exact:facing}:{ideal:facing},width:{ideal:1920},height:{ideal:1440}},audio:false});
    if(request!==streamRequest||$('capture').hidden||!['idle','live'].includes(step)||document.hidden){feed.getTracks().forEach(track=>track.stop());return;}
    stream=feed;
    const track=feed.getVideoTracks()[0];
    const actual=track.getSettings().facingMode;
    if(actual)rear=actual!=='user';
    const caps=track.getCapabilities?.()||{};
    const controls={};
    if(caps.torch)controls.torch=false;
    if(caps.zoom?.min<=1 && caps.zoom.max>=1)controls.zoom=1;
    if(Object.keys(controls).length)await track.applyConstraints({advanced:[controls]}).catch(()=>{});
    if(request!==streamRequest)return;
    $('snap').disabled=true;
    $('video').onloadeddata=()=>{if(stream===feed)$('snap').disabled=false;};
    $('video').srcObject=feed;step='live';render();focusView();
  }catch(e){
    if(request!==streamRequest)return;
    stop();step='idle';error='noCamera';rear=true;render();
  }
}
function reviewFile(file,isChart=false){
  if(!file||step==='busy')return;
  if(!isChart&&!permitted){requestConsent(()=>reviewFile(file));return}
  discard();
  if(file.size>12*1024*1024)error='tooLarge';
  else if(!['image/jpeg','image/png','image/webp'].includes(file.type))error='invalid';
  if(error){render();return;}
  blob=file; chart=isChart;url=URL.createObjectURL(blob);
  $('preview').onerror=()=>{discard();error='invalid';render();};
  $('preview').src=url;step='review';render();focusView();
}
function snap(){
  const v=$('video');if(!v.videoWidth||v.readyState<2)return;
  const c=document.createElement('canvas');
  c.width=v.videoWidth;c.height=v.videoHeight;
  c.getContext('2d').drawImage(v,0,0);
  const request=streamRequest;
  $('snap').disabled=true;
  c.toBlob(file=>{
    if(request===streamRequest&&step==='live'){
      $('snap').disabled=false;
      if(file)reviewFile(file);
      else {error='failed';render();}
    }
  },'image/jpeg',.96);
}
function sample(){
  const c=document.createElement('canvas');
  c.width=960;c.height=600;
  const g=c.getContext('2d');
  g.fillStyle='#d8dee2';g.fillRect(0,0,960,600);
  g.fillStyle='#122744';g.font='bold 25px sans-serif';g.fillText('PANIT   /   '+t('chartTitle'),56,64);
  ['#323a5a','#2162ab','#62cae4','#189680','#d9b048','#d38369','#b23c4d','#665c99'].forEach((color,i)=>{
    g.fillStyle=color;g.fillRect(56+107*i,100,98,135);
    g.fillStyle='hsl(0 0% '+(12+i*11)+'%)';g.fillRect(56+107*i,244,98,78);
  });
  for(let j=0;j<6;j++){
    const w=2+j*2;
    for(let x=0;x+w<128;x+=2*w){g.fillStyle='#1b273f';g.fillRect(56+j*143+x,360,w,151);}
  }
  g.fillStyle='#888';g.fillRect(765,442,140,111);
  c.toBlob(file=>reviewFile(file,true),'image/png');
}
async function run(){
  if(!chart&&!permitted)return;
  if(!statusData||step!=='review'||!blob||(!chart&&!$('reference').checked))return;
  const request=++analysisId;
  error='';step='busy';render();
  try{
    await new Promise(resolve=>setTimeout(resolve,32));
    if(request!==analysisId)return;
    const data=await offline.analyze($('preview'),blob,chart,$('wantNotes')?.checked||false,
      s=>{$('working').textContent=t('loadingNotes')+' '+s;});
    // Do not accept responses from stale classifier scripts or older servers.
    if(request!==analysisId)return;
    if(data.policy!=='panit-binary-filter')throw new Error('failed');
    const maps=data.map;delete data.map;
    result={...data,mode,chart,language:lang,id:++seq};
    records.push(result);step='done';setMap(maps);
  }catch(e){
    if(request!==analysisId)return;
    console.warn('Analysis failed',e);error=['invalid','tooLarge'].includes(e.message)?e.message:'failed';step='review';
  }
  render();focusView();
}
function download(text,name,mime){
  const a=document.createElement('a');
  a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:mime}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
function save(r){
  download(JSON.stringify({...r,display_language:lang,english:caption(r,'en'),localized:caption(r,lang),safety:t('notice')+' '+t('bias')},null,2),'PANIT-'+r.id+'.json','application/json');
}
function csv(){
  const rows=records.map(r=>({id:r.id,mode:r.mode,chart:r.chart,policy:r.policy,gate:r.gate,issues:r.issues.join('/'),...r.quality,version:r.version,task:r.task,preprocessing:r.preprocessing,field_fraction:r.field_fraction,model:r.model,outcome:r.outcome,reason:r.reason,language:r.language,vlm:r.description?.model,revision:r.description?.revision,prompt:r.description?.prompt,english:caption(r,'en'),localized:caption(r,r.language),safety:r.notice}));
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  download('\ufeff'+[Object.keys(rows[0]),...rows.map(Object.values)].map(row=>row.map(quote).join(',')).join('\r\n'),'PANIT-session.csv','text/csv;charset=utf-8');
}
$('language').onchange=e=>{lang=e.target.value;render();};
$('free').onclick=()=>{mode='C0';render();};
$('hood').onclick=()=>{mode='C1';if(!rear&&step==='live'){rear=true;camera();}render();};
$('status').onclick=()=>location.hash='guide';
$('back').onclick=()=>location.hash='capture';
$('guideChart').onclick=()=>{
  if(step!=='idle')return;
  location.hash='capture';
  sample();
};
$('camera').onclick=()=>{rear=true;camera();};
$('flip').onclick=()=>{rear=!rear;camera();};
$('upload').onclick=()=>requestConsent(()=>$('picker').click());
for(const id of ['picker','native'])$(id).onchange=e=>{reviewFile(e.target.files[0]);e.target.value='';};
$('reference').onchange=()=>{$('run').disabled=!statusData||!$('reference').checked;};
$('snap').onclick=snap;$('sample').onclick=sample;
$('reset').onclick=$('again').onclick=()=>{discard();focusView();};
$('run').onclick=run;$('save').onclick=()=>save(result);
$('csv').onclick=csv;
$('records').onclick=e=>{const btn=e.target.closest('[data-save]');if(btn)save(records.find(r=>r.id===Number(btn.dataset.save)));};
$('clear').onclick=()=>$('confirmClear').showModal();
$('cancel').onclick=()=>$('confirmClear').close();
$('erase').onclick=()=>{records=[];if(step==='done')discard();renderLog();$('confirmClear').close();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&step==='live')discard();});
window.addEventListener('pagehide',clearSession);
window.addEventListener('hashchange',route);
$('view').ondragover=e=>{e.preventDefault();if(step==='idle')$('view').classList.add('drag');};
$('view').ondragleave=()=>$('view').classList.remove('drag');
$('view').ondrop=e=>{e.preventDefault();$('view').classList.remove('drag');if(step==='idle')reviewFile(e.dataTransfer.files[0]);};

let startupFailed=false;
$('tryAgain').onclick=()=>location.reload();
route();render();
offline.init().then(data=>{statusData=data;render();}).catch(e=>{console.error('PANIT could not start',e);startupFailed=true;render();});
