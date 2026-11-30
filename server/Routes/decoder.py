from flask import Blueprint, request, jsonify
from PIL import Image # type: ignore

decoder = Blueprint("decoder", __name__)

@decoder.route("/", methods=["POST"])
def decode():
    # Get image from the request
    if "image" not in request.files:
        return jsonify({"error": "Image is required"}), 400

    image_file = request.files["image"]

    # Open image and convert it to RGB
    image = Image.open(image_file).convert("RGB")
    pixels = list(image.getdata())

    # Extract the last bit from each color value
    binary_data = ""

    for pixel in pixels:
        for color in pixel:
            binary_data += str(color & 1)

    # First 32 bits contain the message length
    if len(binary_data) < 32:
        return jsonify({"error": "Image is too small"}), 400

    message_length = int(binary_data[:32], 2)

    # Get the message bits
    message_bits = binary_data[32:32 + message_length * 8]

    if len(message_bits) != message_length * 8:
        return jsonify({"error": "No hidden message found"}), 400

    # Convert binary message into bytes
    message_bytes = bytes(
        int(message_bits[i:i + 8], 2)
        for i in range(0, len(message_bits), 8)
    )

    # Convert bytes into text
    try:
        message = message_bytes.decode("utf-8")
    except UnicodeDecodeError:
        return jsonify({"error": "Could not decode hidden message"}), 400

    return jsonify({
        "message": message
    })