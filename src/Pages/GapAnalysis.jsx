import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function GapAnalysis() {
  const location = useLocation();
  const navigate = useNavigate();

  const userSkills = location.state?.skills || [];
  const jobTitle = location.state?.jobTitle || "";

  const [requiredSkills, setRequiredSkills] = useState([]);
  const [skillGap, setSkillGap] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!userSkills.length || !jobTitle) {
      setErrorMsg("Missing skills or job title.");
      setLoading(false);
      return;
    }

    axios
      .post("http://localhost:5000/api/skill-gap", {
        job_title: jobTitle,
        user_skills: userSkills,
      })
      .then((res) => {
        if (res.data.error) {
          setErrorMsg(res.data.error);
        } else {
          setRequiredSkills(res.data.required_skills);
          setSkillGap(res.data.skill_gap);
        }
      })
      .catch(() => {
        setErrorMsg("Error fetching skill gap from backend.");
      })
      .finally(() => setLoading(false));
  }, [userSkills, jobTitle]);

  if (loading) {
    return <div className="p-10 text-xl">Analyzing skill gap…</div>;
  }

  if (errorMsg) {
    return (
      <div className="p-10 text-xl text-red-600">
        <h2>Error:</h2>
        <p>{errorMsg}</p>
        <button
          onClick={() => navigate("/skillgap")}
          className="mt-5 px-6 py-2 bg-blue-600 text-white rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-10 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Skill Gap Analysis</h1>

      {/* Job Title */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold">Job Title</h2>
        <p className="text-blue-600 mt-2">{jobTitle}</p>
      </div>

      {/* User Skills */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold">Your Skills</h2>
        <p className="mt-2">{userSkills.join(", ")}</p>
      </div>

      {/* Required Skills */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold">Required Skills for this Role</h2>
        <p className="mt-2">
          {requiredSkills.length ? requiredSkills.join(", ") : "No skills found"}
        </p>
      </div>

      {/* Skill Gap */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold text-red-600">Missing Skills (Skill Gap)</h2>

        {skillGap.length > 0 ? (
          <ul className="list-disc ml-6 mt-3">
            {skillGap.map((skill, i) => (
              <li key={i} className="text-red-700 text-lg">
                {skill}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-green-600 text-lg">
            🎉 No skill gap — You match all required skills!
          </p>
        )}
      </div>

      <button
        onClick={() => navigate("/skillgap")}
        className="px-6 py-2 bg-blue-600 text-white rounded"
      >
        Back
      </button>
    </div>
  );
}
