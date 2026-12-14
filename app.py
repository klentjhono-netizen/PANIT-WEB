
import os
import json
import tempfile

import streamlit as st
import torch
import torch.nn as nn
import numpy as np
import cv2

from PIL import Image, ImageOps
from torchvision import models, transforms


# ==========================================
# PANIT CONFIGURATION
# ==========================================

st.set_page_config(
    page_title="PANIT | AI Skin Screening",
    page_icon="🔬",
    layout="wide"
)

MODEL_PATH = "best.pt"

CLASSES = [
    "ERYTHRODERMIC PSORIASIS",
    "GUTTATE PSORIASIS",
    "INVERSE PSORIASIS",
    "NORMAL SKIN",
    "PLAQUE PSORIASIS",
    "PUSTULAR PSORIASIS"
]

MIN_CONFIDENCE = 0.55
MIN_MARGIN = 0.15

MIN_WIDTH = 224
MIN_HEIGHT = 224
MIN_BLUR_SCORE = 20.0

DEVICE = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)


# ==========================================
# MODEL LOADING
# ==========================================

@st.cache_resource
def load_model():

    model = models.efficientnet_b0(weights=None)

    in_features = model.classifier[1].in_features

    model.classifier[1] = nn.Linear(
        in_features,
        len(CLASSES)
    )

    state_dict = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    model.load_state_dict(state_dict, strict=True)

    model.to(DEVICE)
    model.eval()

    return model


# ==========================================
# IMAGE TRANSFORMATION
# ==========================================

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


# ==========================================
# IMAGE STANDARDIZATION
# ==========================================

def standardize_image(uploaded_file):

    image = Image.open(uploaded_file)

    image = ImageOps.exif_transpose(image)

    image = image.convert("RGB")

    return image


# ==========================================
# IMAGE QUALITY GATING
# ==========================================

def assess_quality(image):

    image_np = np.array(image)

    height, width = image_np.shape[:2]

    gray = cv2.cvtColor(
        image_np,
        cv2.COLOR_RGB2GRAY
    )

    blur_score = cv2.Laplacian(
        gray,
        cv2.CV_64F
    ).var()

    brightness = float(np.mean(gray))
    contrast = float(np.std(gray))

    dark_fraction = float(np.mean(gray <= 5))
    bright_fraction = float(np.mean(gray >= 250))

    reasons = []

    if width < MIN_WIDTH or height < MIN_HEIGHT:
        reasons.append("LOW RESOLUTION")

    if blur_score < MIN_BLUR_SCORE:
        reasons.append("POSSIBLE BLUR")

    if dark_fraction > 0.30:
        reasons.append("EXCESSIVE DARK PIXELS")

    if bright_fraction > 0.30:
        reasons.append("EXCESSIVE BRIGHT PIXELS")

    return {
        "width": width,
        "height": height,
        "blur_score": blur_score,
        "brightness": brightness,
        "contrast": contrast,
        "dark_fraction": dark_fraction,
        "bright_fraction": bright_fraction,
        "quality_status": "PASS" if not reasons else "REJECT",
        "quality_reasons": reasons
    }


# ==========================================
# MODEL PREDICTION
# ==========================================

def predict_image(model, image):

    tensor = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():

        logits = model(tensor)

        probabilities = torch.softmax(
            logits,
            dim=1
        )[0]

    values, indices = torch.topk(
        probabilities,
        k=2
    )

    confidence = float(values[0].item())
    second_confidence = float(values[1].item())

    predicted_index = int(indices[0].item())

    margin = confidence - second_confidence

    uncertainty = 1.0 - confidence

    accepted = (
        confidence >= MIN_CONFIDENCE
        and margin >= MIN_MARGIN
    )

    return {
        "predicted_class": CLASSES[predicted_index],
        "confidence": confidence,
        "second_confidence": second_confidence,
        "prediction_margin": margin,
        "uncertainty": uncertainty,
        "decision": "ACCEPT" if accepted else "ABSTAIN"
    }


# ==========================================
# WEBSITE DESIGN
# ==========================================

st.markdown("""
<style>

.main {
    background-color: #f7f9fc;
}

.block-container {
    padding-top: 2rem;
}

.hero {
    background: linear-gradient(120deg, #102a43, #167d8d);
    padding: 35px;
    border-radius: 18px;
    color: white;
    margin-bottom: 25px;
}

.hero h1 {
    color: white;
    font-size: 48px;
    margin-bottom: 5px;
}

.hero p {
    color: #e1f5f5;
    font-size: 17px;
}

.result-card {
    background: #edf5f7;
    padding: 22px;
    border-radius: 14px;
    margin-top: 12px;
}

</style>
""", unsafe_allow_html=True)


# ==========================================
# SIDEBAR
# ==========================================

with st.sidebar:

    st.title("🔬 PANIT")

    st.caption("AI-Based Psoriasis Image Screening")

    st.divider()

    st.markdown("### Navigation")

    page = st.radio(
        "Select page",
        ["Home", "About PANIT", "Methodology"]
    )

    st.divider()

    st.caption("Research prototype")
    st.caption("Not a medical diagnostic tool.")


# ==========================================
# HOME PAGE
# ==========================================

if page == "Home":

    st.markdown("""
    <div class="hero">

        <h1>PANIT</h1>

        <p>
        AI-Based Psoriasis Image Screening Research System
        </p>

        <p>
        Image Standardization • Quality Gating •
        Uncertainty-Aware Abstention
        </p>

    </div>
    """, unsafe_allow_html=True)

    st.markdown("## Upload Skin Image")

    st.info(
        "Upload a research image for experimental "
        "image-quality assessment and AI classification."
    )

    uploaded_file = st.file_uploader(
        "Choose an image",
        type=["jpg", "jpeg", "png", "avif"]
    )

    if uploaded_file:

        try:

            image = standardize_image(uploaded_file)

            col1, col2 = st.columns([1, 1])

            with col1:

                st.image(
                    image,
                    caption="Uploaded image",
                    use_container_width=True
                )

            with col2:

                st.markdown("### Image Information")

                st.write("Filename:", uploaded_file.name)

                st.write("Dimensions:", image.size)

                st.write("Format: RGB standardized")

            st.divider()

            if st.button(
                "RUN PANIT SCREENING",
                type="primary",
                use_container_width=True
            ):

                with st.spinner("Loading model and screening image..."):

                    quality = assess_quality(image)

                    st.subheader("1. Image Quality Assessment")

                    q1, q2, q3 = st.columns(3)

                    q1.metric("Width", quality["width"])
                    q2.metric("Height", quality["height"])
                    q3.metric(
                        "Blur Score",
                        f'{quality["blur_score"]:.2f}'
                    )

                    st.write(
                        "Brightness:",
                        round(quality["brightness"], 2)
                    )

                    st.write(
                        "Contrast:",
                        round(quality["contrast"], 2)
                    )

                    st.write(
                        "Quality Status:",
                        quality["quality_status"]
                    )

                    if quality["quality_reasons"]:

                        for reason in quality["quality_reasons"]:
                            st.warning(reason)

                    if quality["quality_status"] == "REJECT":

                        st.error(
                            "IMAGE REJECTED: "
                            "The image did not pass preliminary "
                            "technical quality checks."
                        )

                    else:

                        model = load_model()

                        prediction = predict_image(
                            model,
                            image
                        )

                        st.divider()

                        st.subheader("2. AI Classification")

                        st.markdown(
                            f"""
                            <div class="result-card">
                                <h3>Predicted Class</h3>
                                <h2>{prediction["predicted_class"]}</h2>
                            </div>
                            """,
                            unsafe_allow_html=True
                        )

                        st.metric(
                            "Model Confidence",
                            f'{prediction["confidence"] * 100:.2f}%'
                        )

                        st.metric(
                            "Prediction Margin",
                            f'{prediction["prediction_margin"] * 100:.2f}%'
                        )

                        st.metric(
                            "Uncertainty",
                            f'{prediction["uncertainty"] * 100:.2f}%'
                        )

                        st.divider()

                        st.subheader("3. Final Screening Decision")

                        if prediction["decision"] == "ACCEPT":

                            st.success(
                                "ACCEPT — Prediction met the "
                                "experimental confidence and margin rules."
                            )

                        else:

                            st.warning(
                                "ABSTAIN — Prediction withheld "
                                "because one or more acceptance "
                                "requirements were not met."
                            )

                        st.caption(
                            "ACCEPT does not mean a confirmed diagnosis. "
                            "ABSTAIN means the model does not return "
                            "an accepted classification."
                        )

        except Exception as e:

            st.error(f"Screening error: {str(e)}")


# ==========================================
# ABOUT PAGE
# ==========================================

elif page == "About PANIT":

    st.title("About PANIT")

    st.write("""
    PANIT is an experimental artificial intelligence
    research system designed to investigate image-based
    psoriasis classification.

    It combines image-capture standardization,
    preliminary image-quality gating, and
    uncertainty-aware abstention.
    """)

    st.warning(
        "PANIT is not intended to diagnose, treat, "
        "or replace professional medical assessment."
    )


# ==========================================
# METHODOLOGY PAGE
# ==========================================

elif page == "Methodology":

    st.title("PANIT Methodology")

    st.markdown("""
    ### 1. Image Standardization
    - EXIF orientation correction
    - RGB conversion
    - Image resizing and normalization

    ### 2. Quality Gating
    - Image resolution
    - Blur score
    - Brightness
    - Contrast
    - Pixel clipping

    ### 3. AI Classification
    - EfficientNet-B0
    - Six output classes
    - Softmax score calculation

    ### 4. Uncertainty-Aware Abstention
    - Confidence threshold: 55%
    - Prediction margin threshold: 15%
    - ACCEPT or ABSTAIN decision
    """)

    st.warning(
        "Thresholds are experimental and have not "
        "been clinically validated."
    )


# ==========================================
# FOOTER
# ==========================================

st.divider()

st.caption(
    "PANIT | AI-Based Psoriasis Image Screening "
    "Research Prototype"
)
