import React, { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import NavBar from "../Components/NavBar";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const navigate = useNavigate();

  const API_URL = "http://127.0.0.1:5000/upload";

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      // Navigate to Skill Gap page WITH extracted skills
      navigate("/skill-gap", { state: { skills: data.skills } });

    } catch (err) {
      console.error(err);
      alert("Error uploading file");
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50">
        <NavBar isLoggedIn={true} />
      </div>

      <div className="bg-gray-50 pt-20 flex justify-center pb-20">
        <div className="px-10 mt-10 w-full max-w-5xl">

          <h2 className="text-2xl font-bold text-center">Upload Resume</h2>
          <p className="text-gray-600 mt-1 text-center">
            Upload your resume to extract skills and experience automatically
          </p>

          <div className="bg-white p-10 rounded-xl w-full mt-10 shadow">
            <div className="border-2 border-dashed border-gray-300 h-80 rounded-xl flex flex-col justify-center items-center">

              <FiUploadCloud className="text-5xl text-purple-500 mb-4" />

              <p className="font-semibold text-gray-800">
                {file ? file.name : "Drag & drop or choose a file"}
              </p>

              <div className="flex space-x-3 mt-5">
                <label
                  htmlFor="fileInput"
                  className="px-4 py-2 bg-black text-white rounded-md cursor-pointer"
                >
                  Choose File
                </label>

                <button
                  onClick={handleUpload}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md"
                >
                  Upload
                </button>
              </div>

              <input
                type="file"
                id="fileInput"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
              />

              <p className="text-xs text-gray-500 mt-4">
                Supported formats: PDF, DOC, DOCX, TXT (Max 10MB)
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
