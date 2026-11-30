from flask import Flask
from flask_cors import CORS # type: ignore

app = Flask(__name__)

CORS(
    app,
    resources={r"/api/*":{"origins": ["http://localhost:5173","https://ag-stegnify.web.app"]}}
)

from Routes.encoder import encoder
app.register_blueprint(encoder, url_prefix="/api/encoder")

from Routes.decoder import decoder
app.register_blueprint(decoder, url_prefix="/api/decoder")

@app.route('/')
def home():
    return {"message": "server started and database is running"}

if __name__ == "__main__":
    app.run(debug=True)