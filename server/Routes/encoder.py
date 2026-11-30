from flask import Blueprint, request, send_file, jsonify
from PIL import Image # type: ignore
from io import BytesIO

encoder = Blueprint("encoder", __name__)


@encoder.route("/", methods=["POST"])
def encode():
    # Get image and message from the request
    if "image" not in request.files:
        return jsonify({"error": "Image is required"}), 400

    image_file = request.files["image"]
    message = request.form.get("message", "")

    if not message:
        return jsonify({"error": "Message is required"}), 400

    # Open image and convert it to RGB
    image = Image.open(image_file).convert("RGB")
    pixels = list(image.getdata())

    # Convert message into bytes
    message_bytes = message.encode("utf-8")

    # Store message length in the first 4 bytes
    data = len(message_bytes).to_bytes(4, "big") + message_bytes

    # Convert data into binary
    binary_message = "".join(
        format(byte, "08b") for byte in data
    )

    # Check whether image has enough space
    available_bits = len(pixels) * 3

    if len(binary_message) > available_bits:
        return jsonify({"error": "Message is too large for this image"}), 400

    # Hide message in the least significant bit of each color value
    new_pixels = []
    bit_index = 0

    for pixel in pixels:
        new_pixel = []

        for color in pixel:
            if bit_index < len(binary_message):
                bit = int(binary_message[bit_index])

                # Replace the last bit of the color value
                color = (color & 254) | bit
                bit_index += 1

            new_pixel.append(color)

        new_pixels.append(tuple(new_pixel))

    # Create the encoded image
    encoded_image = Image.new("RGB", image.size)
    encoded_image.putdata(new_pixels)

    # Return image as PNG
    output = BytesIO()
    encoded_image.save(output, format="PNG")
    output.seek(0)

    return send_file(
        output,
        mimetype="image/png",
        as_attachment=True,
        download_name="encoded_image.png"
    )