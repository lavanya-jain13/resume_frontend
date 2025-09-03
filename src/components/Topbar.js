import { saveResume, getSuggestions } from "../api";

export default function Topbar({ resume, setAiSuggestions, handlePrint }) {
  const handleAI = async () => {
    try {
      const text = JSON.stringify(resume);
      const res = await getSuggestions(text);
      setAiSuggestions(res.data.suggestions);
    } catch (err) {
      setAiSuggestions("❌ Failed to fetch AI suggestions");
    }
  };

  const handleSave = async () => {
    try {
      await saveResume(resume);
      alert("✅ Resume saved successfully!");
    } catch (err) {
      alert("❌ Failed to save resume");
    }
  };

  return (
    <header className="bg-white shadow px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold text-indigo-700">AI Resume Builder</h1>
      <div className="space-x-3">
        <button onClick={handleAI} className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">
          ✨ AI Suggest
        </button>
        <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          Save
        </button>
        <button onClick={handlePrint} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Download PDF
        </button>
      </div>
    </header>
  );
}
