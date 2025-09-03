export default function ExperienceForm({ resume, setResume }) {
  const addExperience = () => {
    setResume({
      ...resume,
      experience: [...resume.experience, { role: "", company: "", period: "" }],
    });
  };

  const updateExperience = (i, field, value) => {
    const updated = [...resume.experience];
    updated[i][field] = value;
    setResume({ ...resume, experience: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Experience</h2>
      {resume.experience.map((exp, i) => (
        <div key={i} className="space-y-2 mb-4 border p-3 rounded">
          <input
            type="text"
            placeholder="Role"
            className="w-full p-2 border rounded"
            value={exp.role}
            onChange={(e) => updateExperience(i, "role", e.target.value)}
          />
          <input
            type="text"
            placeholder="Company"
            className="w-full p-2 border rounded"
            value={exp.company}
            onChange={(e) => updateExperience(i, "company", e.target.value)}
          />
          <input
            type="text"
            placeholder="Period"
            className="w-full p-2 border rounded"
            value={exp.period}
            onChange={(e) => updateExperience(i, "period", e.target.value)}
          />
        </div>
      ))}
      <button
        onClick={addExperience}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        + Add Experience
      </button>
    </div>
  );
}
