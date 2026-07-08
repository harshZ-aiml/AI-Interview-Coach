from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "AI Interview Coach Backend Running"

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    answer = data.get("answer", "")

    sentiment = TextBlob(answer).sentiment.polarity

    words = len(answer.split())
    confidence = min(100, words * 4)

    if len(answer) < 20:
        feedback = "Answer is too short."
        score = 3
    elif sentiment > 0:
        feedback = "Good confidence and positive response."
        score = 8
    else:
        feedback = "Try to be more confident and detailed."
        score = 6

    return jsonify({
        "score": score,
        "confidence": confidence,
        "feedback": feedback
    })

if __name__ == "__main__":
    app.run(debug=True)