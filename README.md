
# AI Traffic Sign Recognizer (Python Version)

This Python script uses the Google Gemini API to recognize and identify traffic signs from an image file.

## Features

- Simple Command-Line Interface (CLI).
- Analyzes a local image file.
- Provides the name of the identified traffic sign.

## Setup

1.  **Create a virtual environment (recommended):**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

2.  **Install the required dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

3.  **Set up your API Key:**
    -   Create a new file named `.env` in the same directory.
    -   Open the `.env` file and add your Google Gemini API key like this:

    ```
    # .env file
    API_KEY=YOUR_API_KEY_HERE
    ```
    Replace `YOUR_API_KEY_HERE` with your actual key.

## Usage

Run the script from your terminal, passing the path to your image file as an argument.

```bash
python recognize_sign.py /path/to/your/image.jpg
```

### Example

```bash
# Assuming you have an image named 'stop-sign.jpg'
python recognize_sign.py ./stop-sign.jpg
```

**Example Output:**

```
Analysing './stop-sign.jpg'...

✅ Analysis Complete!
------------------------
Recognized Sign: Stop Sign
------------------------
```

## How It Works

The script loads an image, sends it to the Gemini model (`gemini-2.5-flash`) along with a specific prompt asking for the traffic sign's name. The model's text response is then printed to the console.
