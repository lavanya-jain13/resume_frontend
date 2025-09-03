export default function SkillsForm({ resume, setResume }) {
  const addSkill = () => {
    setResume({ ...resume, skills: [...resume.skills, ""] });
  };

  const updateSkill = (i, value) => {
    const updated = [...resume.skills];
    updated[i] = value;
    setResume({ ...resume, skills: updated });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Skills</h2>
      {resume.skills.map((skill, i) => (
        <input
          key={i}
          type="text"
          placeholder="Skill"
          className="w-full p-2 border rounded mb-2"
          value={skill}
          onChange={(e) => updateSkill(i, e.target.value)}
        />
      ))}
      <button
        onClick={addSkill}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        + Add Skill
      </button>
    </div>
  );
}
