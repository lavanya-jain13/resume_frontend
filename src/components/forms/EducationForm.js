export default function EducationForm({ resume, setResume }) {
  const addEducation = () => {
    setResume({
      ...resume,
      education: [...resume.education, { school: "", degree: "", year: "" }],
    });
  };

  const updateEducation = (i, field, value) => {
    const updated = [...resume.education];
    updated[i][field] = value;
    setResume({ ...resume, education: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Education</h2>
      {resume.education.map((edu, i) => (
        <div key={i} className="space-y-2 mb-4 border p-3 rounded">
          <input
            type="text"
            placeholder="School / University"
            className="w-full p-2 border rounded"
            value={edu.school}
            onChange={(e) => updateEducation(i, "school", e.target.value)}
          />
          <input
            type="text"
            placeholder="Degree"
            className="w-full p-2 border rounded"
            value={edu.degree}
            onChange={(e) => updateEducation(i, "degree", e.target.value)}
          />
          <input
            type="text"
            placeholder="Year"
            className="w-full p-2 border rounded"
            value={edu.year}
            onChange={(e) => updateEducation(i, "year", e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addEducation}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        + Add Education
      </button>
    </div>
  );
}
