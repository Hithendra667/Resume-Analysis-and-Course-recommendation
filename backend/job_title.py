from datasets import load_dataset
import json

# Load dataset
ds = load_dataset("NxtGenIntern/job_titles_and_descriptions")
train_ds = ds["train"]

# Extract job titles column
job_titles = list(set(train_ds["Job Title"]))

# Clean & sort job titles
job_titles = sorted([title.strip() for title in job_titles if isinstance(title, str)])

# Save to JSON for frontend
with open("job_titles.json", "w") as f:
    json.dump(job_titles, f, indent=2)

print(f"Saved {len(job_titles)} job titles to job_titles.json")
