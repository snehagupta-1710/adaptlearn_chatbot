from flask import Flask, render_template, request, jsonify
import os, json

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATE_DIR = os.path.join(BASE_DIR, "templates")
STATIC_DIR = os.path.join(BASE_DIR, "static")
CONTENT_FILE = os.path.join(BASE_DIR, "sample_content.json")

app = Flask(__name__, template_folder=TEMPLATE_DIR, static_folder=STATIC_DIR)

# Load content
with open(CONTENT_FILE, 'r', encoding='utf-8') as f:
    CONTENT = json.load(f)

def find_answer(subject, message):
    message = message.lower().strip()
    topics = CONTENT.get(subject, [])
    for topic in topics:
        for kw in topic.get("keywords", []):
            if kw.lower() in message:
                return topic["answer"]
    return "Sorry, I don't know the answer to that question."

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/ask", methods=["POST"])
def ask():
    data = request.json or {}
    subject = data.get("subject", "introduction_to_database")
    message = data.get("message", "").strip()
    reply = find_answer(subject, message)
    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
