import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SkillGap() {
  const location = useLocation();
  const navigate = useNavigate();

  const extractedSkills = location.state?.skills || "";

  // LEFT SIDE: Skills
  const [skills, setSkills] = useState(
    extractedSkills
      ? extractedSkills.split(",").map((s) => s.trim()).filter(Boolean)
      : []
  );
  const [newSkill, setNewSkill] = useState("");

  // RIGHT SIDE: Job Titles
  const [jobTitles, setJobTitles] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");

  // Load job_titles.json from Flask backend
  useEffect(() => {
    fetch("http://localhost:5000/job-titles")
      .then((res) => res.json())
      .then((data) => setJobTitles(data))
      .catch((err) => console.error("Error loading job titles:", err));
  }, []);

  // Add skill
  const addSkill = () => {
    const value = newSkill.trim();
    if (value && !skills.includes(value)) {
      setSkills([...skills, value]);
    }
    setNewSkill("");
  };

  // Remove skill
  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  return (
    <div className="flex w-full min-h-screen p-10 gap-10 bg-gray-50">

      {/* ---------------- LEFT SIDE ---------------- */}
      <div className="w-1/2 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Extracted Skills</h2>

        {/* Table */}
        <div className="max-h-[60vh] overflow-y-auto border rounded">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-3 py-2 text-left">Skill</th>
                <th className="px-3 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {skills.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-3 py-4 text-gray-500">
                    No skills extracted
                  </td>
                </tr>
              ) : (
                skills.map((skill, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-3 py-2">{skill}</td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Add new skill */}
        <div className="mt-5 flex gap-3">
          <input
            type="text"
            placeholder="Add missing skill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            className="border px-3 py-2 rounded-md w-full"
          />
          <button
            onClick={addSkill}
            className="px-4 py-2 bg-purple-600 text-white rounded-md"
          >
            Add
          </button>
        </div>
      </div>

      {/* ---------------- RIGHT SIDE ---------------- */}
      <div className="w-1/2 bg-white p-6 rounded-lg shadow-md border-2 border-gray-300">
        <h2 className="text-xl font-bold mb-4">Select Job Title</h2>

        {/* Simple Select Dropdown */}
        <select
          className="w-full px-4 py-2 border rounded-md bg-white"
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
        >
          <option value="">-- Select Job Title --</option>
          {jobTitles.map((title, idx) => (
            <option key={idx} value={title}>
              {title}
            </option>
          ))}
        </select>

        {/* Selected Job Display */}
        {selectedJob && (
          <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-md">
            <h3 className="font-semibold text-purple-700">Selected Job:</h3>
            <p className="mt-1">{selectedJob}</p>
          </div>
        )}

        {/* NEXT BUTTON */}
        <div className="mt-6">
          <button
            disabled={!selectedJob}
            onClick={() =>
              navigate("/gap-analysis", {
                state: {
                  skills,
                  jobTitle: selectedJob,
                },
              })
            }
            className={`px-6 py-2 rounded-md text-white 
              ${selectedJob ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"}`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
