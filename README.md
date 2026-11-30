<h1 align="center">Stegnify – Image Steganography</h1>

<p align="center">
  <img src="src/assets/stegnify.png" alt="Stegnify by Azentra Global logo" width="280" />
</p>

<p align="center">
  <strong>Hide secret text inside images and reveal it whenever needed.</strong>
</p>

<p align="center">
  A web-based image steganography project by <strong>Azentra Global</strong>.
</p>

---

<h2>About</h2>

<p>
  Stegnify uses the <strong>Least Significant Bit (LSB)</strong> technique to embed secret text messages into image pixel data while keeping the image's visual appearance largely unchanged.
</p>

<h2>Features</h2>

<ul>
  <li>Encode secret text messages into images</li>
  <li>Decode and retrieve hidden messages</li>
  <li>Download encoded images</li>
  <li>Simple, user-friendly interface</li>
</ul>

<h2>Technologies</h2>

<ul>
  <li><strong>Frontend:</strong> React, Vite, Material UI</li>
  <li><strong>Backend:</strong> Python, Flask</li>
  <li><strong>Image processing:</strong> Pillow</li>
  <li><strong>API requests:</strong> Axios</li>
</ul>

<h2>Getting Started</h2>

<h3>Frontend</h3>

<pre>
npm install
npm run dev
</pre>

<h3>Backend</h3>

<p>From your backend directory, install the dependencies and start the Flask server:</p>

<pre>
pip install -r requirements.txt
python index.py
</pre>

<h2>How to Use</h2>

<ol>
  <li>Upload an image in the encoding section.</li>
  <li>Enter the secret message you want to hide.</li>
  <li>Click <strong>Hide the Message</strong>.</li>
  <li>Download the encoded image.</li>
  <li>To reveal the message, upload the encoded image in the decoding section and click <strong>Reveal Hidden Message</strong>.</li>
</ol>

<h2>Security Note</h2>

<p>
  Steganography hides the existence of a message, but it does not encrypt its contents. Use encryption as well when protecting confidential information.
</p>

---

<p align="center">
  Developed by <strong>Azentra Global</strong>
</p>
