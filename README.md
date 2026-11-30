Stegnify – Image Steganography
<p align="center">
  <img src="src/assets/stegnify.png" alt="Stegnify Logo" width="220" />
</p>
<p align="center">
  Hide secret text messages inside images and reveal them whenever needed.
</p>
About
Stegnify is a web-based image steganography application developed by Azentra Global. It uses the Least Significant Bit (LSB) technique to embed secret text messages into images while keeping their visual appearance largely unchanged.
Features
- Encode secret text messages into images
- Decode and retrieve hidden messages
- Download encoded images
- Simple, user-friendly interface
Technologies
- React and Vite
- Material UI
- Python and Flask
- Pillow
- Axios
Getting Started
1. Frontend
    -npm install
    -npm run dev
2. Backend
    -Run the Flask backend from its backend directory:
    -pip install -r requirements.txt
    -python index.py
How to Use
1. Upload an image in the encoding section.
2. Enter the message you want to hide.
3. Select Hide the Message.
4. Download the encoded image.
5. To reveal a message, upload the encoded image in the decoding section and select Reveal Hidden Message.

Important Note
Steganography hides the presence of a message; it does not encrypt the message. For confidential information, use encryption in addition to steganography.

Developed by Azentra Global.