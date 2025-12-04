import re


def extract_sections(text):
  
    # Common resume section headers
    section_patterns = [
        r"summary", r"profile", r"about me",
        r"skills", r"technical skills", r"tools",
        r"experience", r"work experience", r"employment history",
        r"education", r"academic",
        r"projects", r"personal projects",
        r"certifications", r"certificates",
        r"achievements", r"awards"
    ]

    # we will detect sections by titles
    pattern = r"(?=(" + "|".join(section_patterns) + r"))"

    sections = re.split(pattern, text, flags=re.IGNORECASE)

    # convert to key-value dictionary
    resume_sections = {}
    current_section = "others"

    for part in sections:
        cleaned = part.strip()
        if cleaned.lower() in section_patterns:
            current_section = cleaned.lower()
            resume_sections[current_section] = ""
        else:
            resume_sections[current_section] = resume_sections.get(current_section, "") + " " + cleaned

    return resume_sections




def extract_skills_from_sections(sections):
    SKILL_LIST = [
        # Programming
        "python", "java", "javascript", "c", "c++", "c#", "go", "rust",
        "html", "css", "sql", "typescript", "php", "kotlin", "swift",

        # Data / AI
        "machine learning", "deep learning", "data analysis",
        "tensorflow", "pytorch", "scikit-learn", "nlp", "pandas", "numpy",

        # Cloud
        "aws", "azure", "gcp", "cloud computing",

        # DevOps
        "docker", "kubernetes", "ci/cd", "jenkins", "terraform",

        # Web frameworks
        "react", "angular", "vue", "django", "flask", "spring boot",

        # Databases
        "mysql", "postgresql", "mongodb", "oracle",

        # Softwares / Tools
        "git", "linux", "jira", "postman", "figma"
    ]

    found_skills = set()
    full_text = " ".join(sections.values()).lower()

    for skill in SKILL_LIST:
        if skill.lower() in full_text:
            found_skills.add(skill)

    return ", ".join(sorted(found_skills))




def extract_all(text):
    sections = extract_sections(text)
    skills = extract_skills_from_sections(sections)
    return sections, skills
