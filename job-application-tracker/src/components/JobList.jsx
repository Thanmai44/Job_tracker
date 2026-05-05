import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import AddJob from "./AddJob";
import API from "../services/api";
import { logout } from "../store/authSlice";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const logoutHandler = () => {
    dispatch(logout());
  };

  const deleteJob = async (id) => {
    try {
      await API.delete(`/jobs/${id}`);
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/jobs/${id}`, { status });
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-yellow-900 text-yellow-300";
      case "Interview":
        return "bg-blue-900 text-blue-300";
      case "Rejected":
        return "bg-red-900 text-red-300";
      case "Offer":
        return "bg-emerald-900 text-emerald-300";
      default:
        return "bg-gray-800 text-gray-200";
    }
  };

  const statusCounts = {
    All: jobs.length,
    Applied: jobs.filter((job) => job.status === "Applied").length,
    Interview: jobs.filter((job) => job.status === "Interview").length,
    Offer: jobs.filter((job) => job.status === "Offer").length,
    Rejected: jobs.filter((job) => job.status === "Rejected").length,
  };

  const tabs = ["All", "Applied", "Interview", "Offer", "Rejected"];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company?.toLowerCase().includes(search.toLowerCase()) ||
      job.position?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      activeTab === "All" || job.status === activeTab;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#02060f] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400 via-cyan-400 to-sky-500 shadow-[0_20px_60px_-30px_rgba(14,116,144,0.75)]">
              <span className="text-2xl font-bold text-[#02060f]">JT</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/80">JobTrackr</p>
              <h1 className="text-3xl font-semibold md:text-4xl">Track your applications</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Add Job
            </button>
            <button
              onClick={logoutHandler}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg transition hover:bg-white/10"
              aria-label="Logout"
            >
              ↩
            </button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-3xl border px-6 py-6 text-left transition hover:border-cyan-400/40 ${
                activeTab === tab
                  ? "border-cyan-400/75 bg-white/5 shadow-[0_20px_60px_-40px_rgba(56,189,248,0.85)]"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-sm text-slate-400">{tab}</p>
              <p className="mt-2 text-3xl font-semibold text-white">{statusCounts[tab] ?? 0}</p>
            </button>
          ))}
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-[#08101d]/80 p-6 shadow-[0_40px_120px_-60px_rgba(14,116,144,0.45)] mb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">🔍</span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by company or position..."
                className="w-full rounded-3xl border border-white/10 bg-[#02060f] px-12 py-4 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <select
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value)}
                className="rounded-3xl border border-white/10 bg-[#02060f] px-5 py-4 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                {tabs.map((tab) => (
                  <option key={tab} value={tab}>
                    {tab}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-3xl bg-cyan-400 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Add Job
              </button>
            </div>
          </div>
        </section>

        {filteredJobs.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-white/10 bg-[#08101d]/80 p-14 text-center text-slate-400">
            <p className="text-lg font-semibold text-white">No applications yet</p>
            <p className="mt-2 text-sm text-slate-500">Start tracking your job search by adding your first application.</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-8 rounded-3xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Add your first job
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job._id}
                className="rounded-[2rem] border border-white/10 bg-[#08101d]/90 p-6 shadow-[0_24px_76px_-40px_rgba(14,116,144,0.65)] transition hover:-translate-y-1"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{job.company}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{job.position}</h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-4 py-2 text-xs font-semibold ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                    <select
                      value={job.status}
                      onChange={(e) => updateStatus(job._id, e.target.value)}
                      className="rounded-full border border-white/10 bg-[#02060f] px-4 py-2 text-sm text-white outline-none"
                    >
                      <option>Applied</option>
                      <option>Interview</option>
                      <option>Rejected</option>
                      <option>Offer</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => deleteJob(job._id)}
                    className="rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddJob show={showModal} onClose={() => setShowModal(false)} refresh={fetchJobs} />
    </div>
  );
};

export default JobList;