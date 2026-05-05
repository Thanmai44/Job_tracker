import { useEffect, useState } from "react";
import API from "../services/api";

const AddJob = ({ show, onClose, refresh }) => {
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: "Applied",
    date: new Date().toISOString().slice(0, 10),
    jobUrl: "",
    notes: "",
  });

  useEffect(() => {
    if (show) {
      setForm((prev) => ({
        ...prev,
        date: new Date().toISOString().slice(0, 10),
      }));
    }
  }, [show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/jobs", form);
      refresh();
      setForm({
        company: "",
        position: "",
        status: "Applied",
        date: new Date().toISOString().slice(0, 10),
        jobUrl: "",
        notes: "",
      });
      onClose();
    } catch (err) {
      alert(err.response?.data?.error || "Error adding job");
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[#08101d] p-6 shadow-[0_40px_120px_-60px_rgba(14,116,144,0.75)]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Add Application</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Track a new job application.</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Company *
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Google, Apple, etc."
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Position *
              <input
                type="text"
                name="position"
                value={form.position}
                onChange={handleChange}
                placeholder="Senior Frontend Engineer"
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-300">
              Status
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Rejected</option>
                <option>Offer</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Date
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Job URL
              <input
                type="url"
                name="jobUrl"
                value={form.jobUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Notes
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Referred by John, salary range..."
              rows="4"
              className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-4 py-3 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Add Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJob;