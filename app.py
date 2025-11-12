#Basic Flask server
# - Create a Flask app
# - GET "/" should render templates/index.html
# - GET "/api"/hello" should return JSON: {"message": "Hello from Flask!"}
# - Run with debug=True when executed directly
from flask import Flask, jsonify, render_template
app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/hello")
def api_hello():
    return jsonify({"message": "Hello from Flask!"})

# Add a GET "/api/time" route that returns {"time": "<current time in ISO format>"}
from datetime import datetime
@app.route("/api/time")
def api_time():
    current_time = datetime.utcnow().isoformat() + "Z"
    return jsonify({"time": current_time})


if __name__ == "__main__":
    app.run(port=5001)
