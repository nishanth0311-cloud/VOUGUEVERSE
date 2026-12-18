# VOGUEVERSE – Your Personal Fashion Stylist

VOGUEVERSE is an AI-powered personal fashion styling website that helps users explore outfit combinations based on their preferred fashion styles, clothing colours, and choices.

## Features

- Separate fashion collections for Men and Women
- Multiple fashion styles: Casual, Streetwear, Old Money, and Formal
- Custom clothing colour selection
- AI-powered outfit image generation
- Personal wardrobe and favourites sections
- Outfit details and styling suggestions

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Python
- FastAPI

**AI Integration**
- Cloudflare Workers AI

## Project Structure

```text
VOGUEVERSE/
├── images/
├── index.html
├── style.css
├── script.js
├── main.py
├── requirements.txt
└── .gitignore
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/nishanth0311-cloud/VOGUEVERSE.git
cd VOGUEVERSE
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in the project folder and add your own Cloudflare credentials:

```text
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token
```

Never share or upload your actual API credentials.

### 4. Start the backend

```bash
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

### 5. Open the frontend

Open `index.html` using VS Code Live Server.

## Project Goal

The goal of VOGUEVERSE is to combine fashion styling and AI technology to provide users with a personalized outfit exploration experience.

## Author

Developed as a personal web development project.
