
import os
import uuid
import base64
import requests
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

# Load environment variables
load_dotenv()

ACCOUNT_ID = os.getenv("CLOUDFLARE_ACCOUNT_ID")
API_TOKEN = os.getenv("CLOUDFLARE_API_TOKEN")

MODEL = "@cf/black-forest-labs/flux-1-schnell"

# Project folder
BASE_DIR = Path(__file__).resolve().parent

# Save images outside the Live Server website folder
IMAGE_DIR = BASE_DIR.parent / "vogueverse_generated_images"
IMAGE_DIR.mkdir(parents=True, exist_ok=True)

# Create FastAPI application
app = FastAPI(title="VOGUEVERSE API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve generated images
app.mount(
    "/generated",
    StaticFiles(directory=str(IMAGE_DIR)),
    name="generated"
)


# Outfit request model
class OutfitRequest(BaseModel):
    gender: str
    style: str
    top: str = "Shirt"
    shirt_colour: str
    bottom: str = "Pants"
    pant_colour: str
    shoes: str = "Sneakers"
    accessories: str = "None"


# Home route
@app.get("/")
def home():
    return {
        "message": "VOGUEVERSE API is running"
    }


# Check Cloudflare credentials
@app.get("/check-cloudflare")
def check_cloudflare():

    if not ACCOUNT_ID or not API_TOKEN:
        raise HTTPException(
            status_code=500,
            detail="Cloudflare credentials are missing in .env"
        )

    return {
        "status": "active",
        "message": "Cloudflare credentials loaded successfully"
    }


# Generate outfit image
@app.post("/api/generate-outfit-image")
def generate_outfit_image(data: OutfitRequest):

    # Check Cloudflare credentials
    if not ACCOUNT_ID or not API_TOKEN:
        raise HTTPException(
            status_code=500,
            detail="Cloudflare credentials are missing"
        )

    # Normalize gender
    raw_gender = data.gender.strip().lower()

    gender_mapping = {
        "male": "male",
        "man": "male",
        "men": "male",
        "mens": "male",
        "female": "female",
        "woman": "female",
        "women": "female",
        "womens": "female"
    }

    gender = gender_mapping.get(raw_gender)

    if gender is None:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid gender received: '{data.gender}'. Expected male or female."
        )

    # Select model description
    model_description = (
        "handsome adult male fashion model"
        if gender == "male"
        else "beautiful adult female fashion model"
    )

    # Create image prompt
    prompt = f"""
    Create a high quality luxury fashion photography image.

    Show a full-body {model_description} standing naturally.

    Fashion style: {data.style}.
    Top garment: {data.top}, colour {data.shirt_colour}.
    Bottom garment: {data.bottom}, colour {data.pant_colour}.
    Shoes: {data.shoes}.
    Accessories: {data.accessories}.

    The clothing colours must be clearly visible and accurate.
    Show the complete outfit from head to toe.
    Realistic fabric textures, professional fashion photography,
    elegant studio background, natural lighting,
    luxury fashion magazine aesthetic.

    Do not crop the model.
    """

    # Cloudflare API URL
    url = (
        f"https://api.cloudflare.com/client/v4/accounts/"
        f"{ACCOUNT_ID}/ai/run/{MODEL}"
    )

    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json"
    }

    try:

        # Send image generation request
        response = requests.post(
            url,
            headers=headers,
            json={"prompt": prompt},
            timeout=180
        )

        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"Cloudflare image generation failed: {response.text[:1000]}"
            )

        content_type = response.headers.get(
            "content-type", ""
        ).lower()

        # Handle JSON Base64 image response
        if "application/json" in content_type:

            result = response.json()

            if not result.get("success"):
                raise HTTPException(
                    status_code=502,
                    detail=f"Cloudflare error: {result.get('errors', result)}"
                )

            image_data = result.get(
                "result", {}
            ).get("image")

            if not image_data:
                raise HTTPException(
                    status_code=502,
                    detail="Cloudflare did not return image data"
                )

            image_bytes = base64.b64decode(image_data)

        else:
            # Handle direct binary image response
            image_bytes = response.content

        # Detect image format
        if image_bytes.startswith(b"\xff\xd8\xff"):
            extension = "jpg"

        elif image_bytes.startswith(b"\x89PNG\r\n\x1a\n"):
            extension = "png"

        elif (
            image_bytes.startswith(b"RIFF")
            and image_bytes[8:12] == b"WEBP"
        ):
            extension = "webp"

        else:
            raise HTTPException(
                status_code=502,
                detail="Cloudflare returned an unsupported image format"
            )

        # Save generated image outside website folder
        filename = f"{uuid.uuid4().hex}.{extension}"
        image_path = IMAGE_DIR / filename

        with open(image_path, "wb") as image_file:
            image_file.write(image_bytes)

        # Return image URL
        image_url = (
            f"http://127.0.0.1:8000/generated/{filename}"
        )

        return {
            "success": True,
            "image_url": image_url,
            "message": "Outfit image generated successfully"
        }

    except requests.exceptions.Timeout:
        raise HTTPException(
            status_code=504,
            detail="Image generation timed out. Please try again."
        )

    except requests.exceptions.RequestException as error:
        raise HTTPException(
            status_code=502,
            detail=f"Cloudflare connection error: {str(error)}"
        )
