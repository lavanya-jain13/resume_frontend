export default function PersonalInfoForm({ resume, setResume }) {
  const updateField = (field, value) => {
    setResume({
      ...resume,
      personal: { ...resume.personal, [field]: value },
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Personal Information</h2>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full p-2 border rounded"
        value={resume.personal.name}
        onChange={(e) => updateField("name", e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 border rounded"
        value={resume.personal.email}
        onChange={(e) => updateField("email", e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone"
        className="w-full p-2 border rounded"
        value={resume.personal.phone}
        onChange={(e) => updateField("phone", e.target.value)}
      />
      <input
        type="text"
        placeholder="Address"
        className="w-full p-2 border rounded"
        value={resume.personal.address}
        onChange={(e) => updateField("address", e.target.value)}
      />
      <input
        type="text"
        placeholder="LinkedIn"
        className="w-full p-2 border rounded"
        value={resume.personal.linkedin}
        onChange={(e) => updateField("linkedin", e.target.value)}
      />
      <input
        type="text"
        placeholder="Portfolio / Website"
        className="w-full p-2 border rounded"
        value={resume.personal.portfolio}
        onChange={(e) => updateField("portfolio", e.target.value)}
      />
    </div>
  );
}
