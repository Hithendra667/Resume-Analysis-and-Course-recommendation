# skill_gap_logic.py

from datasets import load_dataset

# Load dataset once
ds = load_dataset("NxtGenIntern/job_titles_and_descriptions")["train"]

def normalize(text):
    """Convert to uppercase for consistent matching."""
    return text.upper().strip()

def get_required_skills(job_title):
    """
    Fetch required skills for a given job title.
    Matches dataset column: "Job Title" and "Skills".
    """
    job_title_norm = normalize(job_title)

    for item in ds:
        dataset_title = normalize(item["Job Title"])

        if dataset_title == job_title_norm:

            skills_field = item["Skills"]

            # If skills stored as comma-separated string
            if isinstance(skills_field, str):
                skills_list = [s.strip() for s in skills_field.split(",") if s.strip()]
            else:
                skills_list = skills_field

            # Normalize skills
            return set(skill.lower().strip() for skill in skills_list)

    return None


def compute_skill_gap(job_title, user_skills):
    """
    Compute which skills user is missing.
    """
    required_skills = get_required_skills(job_title)

    if required_skills is None:
        return {
            "error": f"Job role '{job_title}' not found in dataset.",
            "available_job_titles": list(set(item["Job Title"] for item in ds))[:20],
        }

    user_set = set(skill.lower().strip() for skill in user_skills)
    missing_skills = list(required_skills - user_set)

    return {
        "job_title": job_title,
        "user_skills": user_skills,
        "required_skills": list(required_skills),
        "skill_gap": missing_skills,
    }
