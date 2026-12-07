from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "Flask Backend is running"})

@app.route("/submit", methods=["POST"])
def handle_submission():
    data = request.get_json() or request.form.to_dict()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    role = data.get("role", "").strip()

    if not name or not email or not role:
        return jsonify({"status": "error", "message": "All fields are required"}), 400

    processed_record = {
        "name": name,
        "email": email,
        "role": role,
        "processed_by": "Flask Backend Container"
    }

    return jsonify({
        "status": "success",
        "message": "Data submitted successfully",
        "data": processed_record
    }), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
