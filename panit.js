'use strict';
const labels={
  "en": {
    "capture": "Capture",
    "log": "Session log",
    "guide": "How to use",
    "heading": "Image capture",
    "intro": "Capture or upload a close-up of a printed skin reference.",
    "connecting": "Loading model…",
    "ready": "Model v2 ready",
    "trained": "Model ready",
    "qualityOnly": "Quality checks only",
    "off": "Camera off",
    "rear": "Rear camera",
    "front": "Front camera",
    "flip": "Switch camera",
    "viewfinder": "Camera preview",
    "processing": "Analyzing image…",
    "affirm": "This is an approved study image without personal details. The square contains only the reference skin area.",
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
    "centerTip": "Fill the center square with skin. Keep labels, borders and scale bars outside it.",
    "lighting": "Check the lighting",
    "lightingTip": "Use even light without shadows or glare. Keep the flash off.",
    "hoodCenter": "Align the rear camera. Keep only skin inside the center square.",
    "hoodLight": "Use the diffused LED ring. Keep the flash off and the zoom at 1×.",
    "privacy": "Images stay on this device.",
    "safety": "For research use only.",
    "notice": "This is not a diagnosis. Consult a qualified health professional about skin concerns.",
    "prototype": "Research prototype",
    "review": "Quality thresholds and translations await review.",
    "data": "Image handling",
    "dataBody": "GitHub Pages serves the app and its models. It can log page and file requests. Your browser processes reference images locally. PANIT sends no photos, scores or session records to a server. Reloading clears the log. Use only approved study references.",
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
    "reviewTip": "Check the framing and focus before analyzing the image on this device.",
    "chartTitle": "Test chart",
    "chartTip": "This chart tests the quality checks only. The classifier and visual notes stay off.",
    "check": "Check quality",
    "result": "Analysis result",
    "resultTip": "The CNN compares visible patterns. A clearer match cannot rule out a skin condition.",
    "modelOutput": "Visual comparison · v2",
    "uncertain": "Uncertain",
    "passed": "Quality checks passed",
    "chartOnly": "Test chart only. No classification or AI description was requested.",
    "noModel": "No calibrated model is available.",
    "low": "Below the validation threshold. No class assigned.",
    "retry": "Retake requested",
    "blocked": "No classification or description was run.",
    "blur": "Hold steady and refocus.",
    "dark": "Increase the light evenly.",
    "glare": "Reduce glare or excess light.",
    "frame": "Center the reference and fill the frame.",
    "patch": "Include the gray patch at the lower right.",
    "confidence": "Model score",
    "threshold": "Threshold",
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
    "fieldHint": "The models analyze only the highlighted square.",
    "clear_reference": "Healthy skin",
    "marked_reference": "Psoriasis",
    "scoreDetails": "Model score and cutoff",
    "scoreNote": "This score measures the model’s preference between two patterns. It is not the chance of disease.",
    "focus_ratio": "Relative focus",
    "bias": "A clearer match cannot rule out a skin condition.",
    "unavailable": "Model unavailable",
    "loadError": "Model download failed. Check your connection and use a recent browser with WebAssembly enabled.",
    "credit": "Sources and licenses",
    "rights": "For noncommercial research. The app includes a trained model and no source photos.",
    "reload": "Reload page",
    "optNotes": "Include AI visual notes (about 70 MB on first use).",
    "loadingNotes": "Loading visual notes…",
    "guideTitle": "How to use PANIT",
    "guideIntro": "Use an approved skin reference without personal details. Never use patient photos.",
    "goCapture": "Go to Capture",
    "prepareTitle": "Set up your reference",
    "prepareBody": "On {capture}, wait for {ready}. Choose {free} if you hold the phone or {hood} if you use the fixed mount. Lay the print flat in even light and turn off the flash.",
    "imageTitle": "Take or upload a photo",
    "imageBody": "Select {open} and allow camera access. Fill the center square with skin, keeping labels and borders outside it. Tap {snap}, or use {upload} for a saved JPG, PNG or WebP up to 12 MB.",
    "analyzeTitle": "Review and analyze",
    "analyzeBody": "Check that the square shows only the skin detail and the image is in focus. Use {retake} to start over. Otherwise, tick the box to confirm the reference, then select {run}.",
    "readTitle": "Read the result",
    "readBody": "If PANIT asks for a retake, follow the tips and select {new}. If you see {uncertain}, the model could not choose a label. The score shows how strongly the model favors one pattern.",
    "saveTitle": "Save your results",
    "saveBody": "Use {export} to download one result as JSON. For all results, open {log} and select {csv} before you refresh or close the tab.",
    "practiceTitle": "Practice without a photo",
    "practiceBody": "Open the test chart, then select {check}. This tests image quality only. It won’t give a skin label.",
    "meaningTitle": "What the labels mean",
    "meaningBody": "{marked_reference} means the image looks more like visibly affected areas in the reference photos. {clear_reference} means it looks more like clearer areas in those same photos.",
    "meaningLimit": "Those clearer areas were never confirmed healthy. PANIT cannot diagnose or rule out psoriasis.",
    "aboutModel": "Model and privacy details"
  },
  "fil": {
    "capture": "Kunan",
    "log": "Tala ng sesyon",
    "guide": "Paano gamitin",
    "heading": "Pagkuha ng larawan",
    "intro": "Kunan o mag-upload ng malapítang larawan ng nakaimprentang balat.",
    "connecting": "Inihahanda ang modelo…",
    "ready": "Handa ang modelo v2",
    "trained": "Handa ang modelo",
    "qualityOnly": "Kalidad lang ang susuriin",
    "off": "Patay ang kamera",
    "rear": "Kamera sa likod",
    "front": "Kamera sa harap",
    "flip": "Lumipat ng kamera",
    "viewfinder": "Tanaw ng kamera",
    "processing": "Sinusuri ang larawan…",
    "affirm": "Aprubadong larawan ito na walang personal na detalye. Balat lang ang nasa loob ng parisukat.",
    "open": "Buksan ang kamera",
    "upload": "Mag-upload",
    "snap": "Kunan",
    "run": "Suriin",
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
    "centerTip": "Punuin ng balat ang gitnang parisukat. Ilayo ang mga label, gilid at panukat.",
    "lighting": "Suriin ang ilaw",
    "lightingTip": "Gumamit ng pantay na ilaw. Iwasan ang anino at silaw. Patayin ang flash.",
    "hoodCenter": "Itapat ang likurang kamera. Balat lang ang isama sa gitnang parisukat.",
    "hoodLight": "Gamitin ang LED ring na may diffuser. Patayin ang flash at gamitin ang 1× zoom.",
    "privacy": "Nananatili sa device na ito ang mga larawan.",
    "safety": "Para lamang sa pananaliksik.",
    "notice": "Hindi ito diagnosis. Kumonsulta sa propesyonal sa kalusugan kung may alalahanin sa balat.",
    "prototype": "Prototipong pananaliksik",
    "review": "Susuriin pa ang mga pamantayan at salin.",
    "data": "Paghawak ng larawan",
    "dataBody": "Maaaring itala ng GitHub Pages ang mga kahilingan para sa app at modelo. Dito lang sa device sinusuri ang larawan. Walang larawan, resulta o tala ng sesyon na ipinapadala sa server. Mawawala ang tala kapag ni-reload ang tab. Walang larawan sa na-export na tala. Aprubadong reperensiya lang ang gamitin. Huwag gumamit ng litrato ng pasyente.",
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
    "reviewTip": "Suriin ang pagkakagitna at linaw bago suriin ang larawan sa device na ito.",
    "chartTitle": "Tsart ng pagsubok",
    "chartTip": "Para sa kalidad lang ang tsart. Walang pag-uuri o paglalarawan.",
    "check": "Suriin ang kalidad",
    "result": "Resulta ng pagsusuri",
    "resultTip": "Naghahambing ang CNN ng nakikitang katangian. Maaaring may kondisyon kahit mukhang malinaw ang balat.",
    "modelOutput": "Paghahambing ng larawan · v2",
    "uncertain": "Hindi Tiyak",
    "passed": "Pumasa sa kalidad",
    "chartOnly": "Tsart lang. Walang pag-uuri o paglalarawan ng AI.",
    "noModel": "Walang nakahandang modelo.",
    "low": "Mababa sa itinakdang pamantayan. Walang itinalagang klase.",
    "retry": "Kunan muli",
    "blocked": "Walang ginawang pag-uuri o paglalarawan.",
    "blur": "Huwag igalaw at ayusin ang pokus.",
    "dark": "Dagdagan nang pantay ang ilaw.",
    "glare": "Bawasan ang silaw o sobrang ilaw.",
    "frame": "Igitna at punuin ang kuwadro.",
    "patch": "Isama ang abong marka sa kanang ibaba.",
    "confidence": "Puntos ng modelo",
    "threshold": "Hangganan",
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
    "fieldHint": "Ang nasa loob lang ng parisukat ang sinusuri ng mga modelo.",
    "clear_reference": "Malusog na balat",
    "marked_reference": "Psoriasis",
    "scoreDetails": "Puntos at hangganan",
    "scoreNote": "Sukat ito ng pagpili ng modelo sa dalawang anyo. Hindi ito posibilidad ng sakit.",
    "focus_ratio": "Relatibong linaw",
    "bias": "Hindi matitiyak na walang sakit sa balat kahit mas malinaw ang katugma.",
    "unavailable": "Hindi magamit ang modelo",
    "loadError": "Hindi ma-download ang modelo. Tingnan ang koneksyon at gumamit ng bagong browser na may WebAssembly.",
    "credit": "Mga sanggunian at lisensiya",
    "rights": "Para sa di-komersiyal na pananaliksik. Kasama ang modelo at walang orihinal na larawan.",
    "reload": "I-reload ang pahina",
    "optNotes": "Isama ang paglalarawan ng AI (mga 70 MB sa unang paggamit).",
    "loadingNotes": "Inihahanda ang paglalarawan…",
    "guideTitle": "Paano gamitin ang PANIT",
    "guideIntro": "Gumamit ng aprubadong larawan ng balat na walang personal na detalye. Huwag gumamit ng litrato ng pasyente.",
    "goCapture": "Pumunta sa Kunan",
    "prepareTitle": "Ihanda ang reperensiya",
    "prepareBody": "Sa {capture}, hintaying lumabas ang {ready}. Piliin ang {free} kung hawak mo ang telepono o {hood} kung nakakabit ito sa patungan. Ilatag ang nakaimprentang larawan sa pantay na liwanag at patayin ang flash.",
    "imageTitle": "Kumuha o mag-upload ng litrato",
    "imageBody": "Piliin ang {open} at payagan ang paggamit ng kamera. Punuin ng balat ang parisukat sa gitna. Iwan sa labas ang mga label at gilid. Pindutin ang {snap} o piliin ang {upload} para sa JPG, PNG o WebP na hanggang 12 MB.",
    "analyzeTitle": "Suriin ang kuha",
    "analyzeBody": "Tiyaking malinaw ang larawan at balat lang ang nasa parisukat. Piliin ang {retake} kung kailangan. Kung maayos na, lagyan ng tsek ang kahon para kumpirmahin ang reperensiya at piliin ang {run}.",
    "readTitle": "Basahin ang resulta",
    "readBody": "Kung kailangan ng panibagong kuha, sundin ang mga payo at piliin ang {new}. Kapag {uncertain} ang resulta, walang piniling label ang modelo. Ipinapakita ng puntos kung gaano kalakas ang pagkiling nito sa isang pattern.",
    "saveTitle": "I-save ang mga resulta",
    "saveBody": "Piliin ang {export} para i-download ang isang resulta bilang JSON. Para sa lahat ng resulta, buksan ang {log} at piliin ang {csv} bago i-refresh o isara ang tab.",
    "practiceTitle": "Magsanay nang walang litrato",
    "practiceBody": "Buksan ang tsart at piliin ang {check}. Kalidad lang ng larawan ang susuriin. Walang ibibigay na label para sa balat.",
    "meaningTitle": "Kahulugan ng mga label",
    "meaningBody": "Ang {marked_reference} ay nangangahulugang mas kahawig ng larawan ang mga bahaging may nakikitang marka sa mga reperensiya. Ang {clear_reference} ay nangangahulugang mas kahawig nito ang mga bahaging mas kaunti ang marka sa parehong mga larawan.",
    "meaningLimit": "Hindi nakumpirmang malusog ang mga bahaging iyon. Hindi kayang tiyakin ng PANIT kung may psoriasis o wala.",
    "aboutModel": "Modelo at pagkapribado"
  },
  "ceb": {
    "capture": "Kuha",
    "log": "Talaan sa sesyon",
    "guide": "Unsaon paggamit",
    "heading": "Pagkuha og hulagway",
    "intro": "Pagkuha o pag-upload og duol nga hulagway sa giimprentang reperensiya sa panit.",
    "connecting": "Giandam ang modelo…",
    "ready": "Andam na ang modelo v2",
    "trained": "Andam ang modelo",
    "qualityOnly": "Kalidad lang ang susihon",
    "off": "Naka-off ang kamera",
    "rear": "Kamera sa likod",
    "front": "Kamera sa atubangan",
    "flip": "Ilisi ang kamera",
    "viewfinder": "Tan-aw sa kamera",
    "processing": "Gisusi ang hulagway…",
    "affirm": "Aprubado kini nga hulagway nga walay personal nga detalye. Panit lang ang sulod sa kwadro.",
    "open": "Ablihi ang kamera",
    "upload": "I-upload",
    "snap": "Kuhaa",
    "run": "Susihon",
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
    "centerTip": "Panit lang ang ibutang sa kwadro sa tunga. Ipahilayo ang mga label, kilid ug sukdanan.",
    "lighting": "Susiha ang kahayag",
    "lightingTip": "Gamit og patas nga suga. Likayi ang landong ug silaw. Palonga ang flash.",
    "hoodCenter": "Ipahiangay ang likod nga kamera. Panit lang ang ibutang sa tunga nga kwadro.",
    "hoodLight": "Gamita ang LED ring nga may diffuser. Palonga ang flash ug ipabilin sa 1× ang zoom.",
    "privacy": "Sa kini nga device ra ang mga hulagway.",
    "safety": "Alang lang sa panukiduki.",
    "notice": "Dili kini diyagnosis. Konsulta sa propesyonal sa panglawas kon adunay kabalaka sa panit.",
    "prototype": "Prototipo sa panukiduki",
    "review": "Susihon pa ang mga sukdanan ug hubad.",
    "data": "Pagdumala sa hulagway",
    "dataBody": "Mahimong irekord sa GitHub Pages ang mga hangyo alang sa app ug modelo. Sa kini nga device ra susihon ang hulagway. Walay hulagway, resulta o talaan sa sesyon nga ipadala sa server. Mawala ang talaan kon i-reload ang tab. Walay litrato sa gi-export nga talaan. Aprubadong reperensiya lang ang gamita. Ayaw paggamit og hulagway sa pasyente.",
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
    "reviewTip": "Susiha ang pagkapahimutang ug katin-aw sa hulagway sa dili pa magsugod.",
    "chartTitle": "Tsart sa pagsulay",
    "chartTip": "Alang sa kalidad lang ang tsart. Walay pagklase o paghulagway.",
    "check": "Susihon ang kalidad",
    "result": "Resulta sa pagsusi",
    "resultTip": "Itandi sa CNN ang makita nga mga kinaiya. Posible gihapong may sakit bisan walay klarong marka.",
    "modelOutput": "Pagtandi sa hulagway · v2",
    "uncertain": "Dili Tino",
    "passed": "Napasar sa kalidad",
    "chartOnly": "Tsart lang. Walay pagklase o paghulagway sa AI.",
    "noModel": "Walay andam nga modelo.",
    "low": "Ubos sa gitakdang sukdanan. Walay klase nga gihatag.",
    "retry": "Kuhaa pag-usab",
    "blocked": "Walay pagklase o paghulagway nga gihimo.",
    "blur": "Hupti nga lig-on ug ipokus pag-usab.",
    "dark": "Dugangi ang patas nga suga.",
    "glare": "Pamenosi ang silaw o sobra nga suga.",
    "frame": "Isentro ug pun-a ang kuwadro.",
    "patch": "Iapil ang abohon nga marka sa ubos sa tuo.",
    "confidence": "Puntos sa modelo",
    "threshold": "Sukdanan",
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
    "fieldHint": "Ang sulod lang sa kwadro ang susihon sa mga modelo.",
    "clear_reference": "Himsog nga panit",
    "marked_reference": "Psoriasis",
    "scoreDetails": "Puntos ug sukdanan",
    "scoreNote": "Sukod kini sa pagpili sa modelo tali sa duha ka hitsura. Dili kini posibilidad sa sakit.",
    "focus_ratio": "Relatibong katin-aw",
    "bias": "Bisan mas klaro ang kapareho, posible gihapon nga adunay sakit sa panit.",
    "unavailable": "Dili magamit ang modelo",
    "loadError": "Napakyas ang pag-download sa modelo. Susiha ang koneksyon ug gamita ang bag-ong browser nga may WebAssembly.",
    "credit": "Mga tinubdan ug lisensiya",
    "rights": "Alang sa dili komersiyal nga panukiduki. Apil ang modelo ug walay orihinal nga mga litrato.",
    "reload": "I-reload ang panid",
    "optNotes": "Iapil ang paghulagway sa AI (mga 70 MB sa unang paggamit).",
    "loadingNotes": "Giandam ang paghulagway…",
    "guideTitle": "Unsaon paggamit sa PANIT",
    "guideIntro": "Gamita ang aprubadong hulagway sa panit nga walay personal nga detalye. Ayaw paggamit og litrato sa pasyente.",
    "goCapture": "Adto sa Kuha",
    "prepareTitle": "Andama ang reperensiya",
    "prepareBody": "Sa {capture}, hulata nga makita ang {ready}. Pilia ang {free} kon nagkupot ka sa telepono o {hood} kon naa kini sa patunganan. Ipatag ang giimprentang hulagway sa patas nga kahayag ug palonga ang flash.",
    "imageTitle": "Pagkuha o pag-upload og litrato",
    "imageBody": "Pilia ang {open} ug tugoti ang paggamit sa kamera. Pun-a og panit ang kwadro sa tunga. Ibilin sa gawas ang mga label ug kilid. Pislita ang {snap} o pilia ang {upload} alang sa JPG, PNG o WebP nga hangtod sa 12 MB.",
    "analyzeTitle": "Susihon ang kuha",
    "analyzeBody": "Siguroha nga klaro ang litrato ug panit lang ang naa sa kwadro. Pilia ang {retake} kon gikinahanglan. Kon maayo na, tseki ang kahon aron kumpirmahon ang reperensiya ug pilia ang {run}.",
    "readTitle": "Basaha ang resulta",
    "readBody": "Kon kinahanglan usbon ang kuha, sunda ang mga tambag ug pilia ang {new}. Kon {uncertain} ang resulta, walay napiling label ang modelo. Gipakita sa puntos kon unsa ka kusog ang pagpabor sa modelo sa usa ka hitsura.",
    "saveTitle": "I-save ang mga resulta",
    "saveBody": "Pilia ang {export} aron ma-download ang usa ka resulta isip JSON. Para sa tanang resulta, ablihi ang {log} ug pilia ang {csv} sa dili pa i-refresh o sirad-an ang tab.",
    "practiceTitle": "Pagpraktis nga walay litrato",
    "practiceBody": "Ablihi ang tsart ug pilia ang {check}. Kalidad ra sa hulagway ang susihon. Walay ihatag nga label sa panit.",
    "meaningTitle": "Kahulogan sa mga label",
    "meaningBody": "Ang {marked_reference} nagpasabot nga mas susama ang hulagway sa mga bahin nga adunay klarong marka sa mga reperensiya. Ang {clear_reference} nagpasabot nga mas susama kini sa mga bahin nga mas gamay ang marka sa maong mga litrato.",
    "meaningLimit": "Wala makumpirma nga himsog ang maong mga bahin. Dili matino sa PANIT kon adunay psoriasis o wala.",
    "aboutModel": "Modelo ug pagkapribado"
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
const scorePct = n => n>=.99999?'&gt;99.999%':(n*100).toFixed(4)+'%';
function updateField(){
  const live=step==='live';
  const element=live?$('video'):$('preview');
  const w=live?element.videoWidth:element.naturalWidth;
  const h=live?element.videoHeight:element.naturalHeight;
  const usingCrop=!!(w&&h&&!chart&&(live||url)&&step!=='busy');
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
const outcome = r => r.outcome==='chart'?'passed':r.reason==='retake'?'retry':r.outcome;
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
  $('params').textContent=model?model+' · T = '+statusData.temperature.toFixed(4)+' · '+t('threshold')+' '+(100*statusData.threshold).toFixed(4)+'%':t(startupFailed?'unavailable':'connecting');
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
  renderLog();
}
function renderResult(){
  const r=result, failed=r.issues.length>0;
  let html='<div class="resultTitle">'+icon(failed?'triangle-alert':chart?'flask-conical':'layers')+t(chart?'chartTitle':failed?'uncertain':'modelOutput')+'</div>';
  html+='<div class="outcome">'+t(outcome(r))+'</div>';
  if(failed){
    html+='<ul>'+r.issues.map(k=>'<li>'+t(k)+'</li>').join('')+'</ul><p>'+t('blocked')+'</p>';
  }else if(r.reason)html+='<p>'+t(r.reason)+'</p>';
  if(r.confidence!==null){
    html+='<details class="scoreFold"><summary>'+t('scoreDetails')+'</summary><dl>'+pair('confidence',scorePct(r.confidence))+pair('threshold',scorePct(r.threshold))+'</dl><p>'+t('scoreNote')+'</p></details>';
  }
  if(!chart)html+='<p class="caution">'+t('notice')+' '+t('bias')+'</p>';
  html+='<hr><details '+(failed||chart?'open':'')+'><summary>'+t('technical')+'</summary><dl>';
  for(const key of ['focus_ratio','sharpness','brightness','under','over','uniformity_cv','framing','patch']){
    html+=pair(key==='patch'?'patchMetric':key,['focus_ratio','sharpness','brightness'].includes(key)?r.quality[key].toFixed(key==='focus_ratio'?4:2):pct(r.quality[key]));
  }
  html+='</dl></details>';
  if(r.gate==='provisional')html+='<p>'+t('provisional')+'</p>';
  if(r.description){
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
  $('records').innerHTML=records.slice().reverse().map(r=>'<div class="row"><span class="tile">'+icon(r.chart?'flask-conical':'scan')+'</span><div><strong>#'+r.id+' · '+t(outcome(r))+'</strong><p>'+t(r.chart?'chartTitle':r.mode==='C0'?'free':'hood')+' · PANIT v2'+'</p></div><button data-save="'+r.id+'" class="link">'+icon('download')+t('export')+'</button></div>').join('');
}
function stop(){
  ++streamRequest;
  stream?.getTracks().forEach(track=>track.stop());
  stream=null; $('video').srcObject=null;
}
function discard(){
  stop();
  $('preview').onerror=null;if(url)URL.revokeObjectURL(url);
  url=null; blob=null; chart=false; error=''; result=null; step='idle';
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
  window.scrollTo(0,0);
}
function focusView(){
  if(location.hash==='#capture'||!location.hash){
    if(matchMedia('(max-width:800px)').matches)window.scrollTo(0,Math.max(0,$('captureTitle').getBoundingClientRect().top+scrollY-14));
  }
}
async function camera(){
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
  if(!statusData||step!=='review'||!blob||(!chart&&!$('reference').checked))return;
  error='';step='busy';render();
  try{
    await new Promise(resolve=>setTimeout(resolve,32));
    const data=await offline.analyze($('preview'),blob,chart,$('wantNotes').checked,
      s=>{$('working').textContent=t('loadingNotes')+' '+s;});
    result={...data,mode,chart,language:lang,id:++seq,threshold:data.threshold};
    records.push(result);step='done';
  }catch(e){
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
  download(JSON.stringify({...r,display_language:lang,english:caption(r,'en'),localized:caption(r,lang),safety:t('notice')+' '+t('bias')},null,2),'PANIT-v2-'+r.id+'.json','application/json');
}
function csv(){
  const rows=records.map(r=>({id:r.id,mode:r.mode,chart:r.chart,gate:r.gate,issues:r.issues.join('/'),...r.quality,version:r.version,task:r.task,preprocessing:r.preprocessing,field_fraction:r.field_fraction,model:r.model,score_1:r.probability,confidence:r.confidence,threshold:r.threshold,outcome:r.outcome,reason:r.reason,language:r.language,vlm:r.description?.model,revision:r.description?.revision,prompt:r.description?.prompt,english:caption(r,'en'),localized:caption(r,r.language),safety:r.notice}));
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  download('\ufeff'+[Object.keys(rows[0]),...rows.map(Object.values)].map(row=>row.map(quote).join(',')).join('\r\n'),'PANIT-v2-session.csv','text/csv;charset=utf-8');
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
$('upload').onclick=()=>$('picker').click();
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
window.addEventListener('pagehide',stop);
window.addEventListener('hashchange',route);
$('view').ondragover=e=>{e.preventDefault();if(step==='idle')$('view').classList.add('drag');};
$('view').ondragleave=()=>$('view').classList.remove('drag');
$('view').ondrop=e=>{e.preventDefault();$('view').classList.remove('drag');if(step==='idle')reviewFile(e.dataTransfer.files[0]);};

let startupFailed=false;
$('tryAgain').onclick=()=>location.reload();
route();render();
offline.init().then(data=>{statusData=data;render();}).catch(e=>{console.error('PANIT v2 could not start',e);startupFailed=true;render();});
