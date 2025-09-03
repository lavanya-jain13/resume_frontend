import { useState, useRef } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ResumePreview from "./components/ResumePreview";
import PersonalInfoForm from "./components/forms/PersonalInfoForm";
import EducationForm from "./components/forms/EducationForm";
import ExperienceForm from "./components/forms/ExperienceForm";
import SkillsForm from "./components/forms/SkillsForm";
import ProjectsForm from "./components/forms/ProjectsForm";
import CertificationsForm from "./components/forms/CertificationsForm";
import { useReactToPrint } from "react-to-print";

const sections = [
  "Personal Info",
  "Education",
  "Experience",
  "Skills",
  "Projects",
  "Certifications",
];

function App() {
  const [active, setActive] = useState("Personal Info");
  const [resume, setResume] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
      portfolio: "",
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
  });
  const [aiSuggestions, setAiSuggestions] = useState("");

  const previewRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => previewRef.current,
  });

  return (
    <div className="flex flex-col h-screen">
      {/* Topbar with AI, Save, Download */}
      <Topbar
        resume={resume}
        setAiSuggestions={setAiSuggestions}
        handlePrint={handlePrint}
      />

      <div className="flex flex-1">
        {/* Sidebar for sections */}
        <Sidebar active={active} setActive={setActive} sections={sections} />

        {/* Main form area */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {active === "Personal Info" && (
            <PersonalInfoForm resume={resume} setResume={setResume} />
          )}
          {active === "Education" && (
            <EducationForm resume={resume} setResume={setResume} />
          )}
          {active === "Experience" && (
            <ExperienceForm resume={resume} setResume={setResume} />
          )}
          {active === "Skills" && (
            <SkillsForm resume={resume} setResume={setResume} />
          )}
          {active === "Projects" && (
            <ProjectsForm resume={resume} setResume={setResume} />
          )}
          {active === "Certifications" && (
            <CertificationsForm resume={resume} setResume={setResume} />
          )}

          {/* AI Suggestions Section */}
          {aiSuggestions && (
            <div className="mt-6 bg-yellow-50 p-4 border rounded">
              <h3 className="font-semibold mb-2">✨ AI Suggestions</h3>
              <p className="whitespace-pre-line text-gray-700">
                {aiSuggestions}
              </p>
            </div>
          )}
        </main>

        {/* Live Resume Preview */}
        <ResumePreview resume={resume} previewRef={previewRef} />
      </div>
    </div>
  );
}

export default App;
