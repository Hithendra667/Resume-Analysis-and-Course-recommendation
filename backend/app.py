from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import fitz
import os
from resume_db import get_db
from skill_extraction import extract_all          # Your extraction logic
from skill_gap_logic import compute_skill_gap     # ⬅ NEW IMPORT

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# --------------------------------------------------------
# PDF TEXT EXTRACTION
# --------------------------------------------------------
def extract_text_from_pdf(path):
    text = ""
    try:
        with fitz.open(path) as doc:
            for page in doc:
                text += page.get_text()
    except Exception as e:
        print("Error extracting PDF:", e)
    return text


# --------------------------------------------------------
# UPLOAD RESUME ENDPOINT
# --------------------------------------------------------
@app.route("/upload", methods=["POST"])
def upload_resume():
    file = request.files.get("resume")

    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    filename = file.filename
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)

    # Extract raw text from PDF
    full_text = extract_text_from_pdf(file_path)

    # Extract all resume sections + skills
    sections, skills = extract_all(full_text)

    experience = sections.get("experience", "").strip()
    education = sections.get("education", "").strip()
    projects = sections.get("projects", "").strip()
    summary = sections.get("summary", "").strip()

    # Save extracted data into DB
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO resumes (filename, full_text, skills, experience, education) VALUES (?, ?, ?, ?, ?)",
        (filename, full_text, skills, experience, education)
    )
    conn.commit()
    resume_id = cursor.lastrowid
    conn.close()

    # Send extracted data back to frontend
    return jsonify({
        "id": resume_id,
        "filename": filename,
        "text": full_text,
        "skills": skills,
        "experience": experience,
        "education": education,
        "projects": projects,
        "summary": summary,
    })


# --------------------------------------------------------
# SEND JOB TITLES FOR AUTOCOMPLETE DROPDOWN
# --------------------------------------------------------
@app.route("/job-titles")
def job_titles():
    return send_from_directory("static", "job_titles.json")


# --------------------------------------------------------
# ⭐ NEW: SKILL GAP API
# --------------------------------------------------------
@app.route("/api/skill-gap", methods=["POST"])
def skill_gap():
    data = request.json

    job_title = data.get("job_title")
    user_skills = data.get("user_skills")

    if not job_title or not user_skills:
        return jsonify({"error": "Missing job_title or user_skills"}), 400

    # Call the logic from skill_gap_logic.py
    result = compute_skill_gap(job_title, user_skills)

    return jsonify(result)


# --------------------------------------------------------
# START SERVER
# --------------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)
