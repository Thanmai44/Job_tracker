const Job = require('../models/Job');

const createJob = async (req, res) => {
  try {
    const newJob = new Job({
      ...req.body,
      userId: req.user.id  
    });
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getJobs = async (req, res) => {
    const jobs = await Job.find({ userId: req.user.id });
    res.json(jobs);
};

const getJobById = async (req, res) => {
    const job = await Job.findOne({ _id: req.params.id, userId: req.user.id });
    if (!job) return res.status(404).json({ message: "Not found" });
    res.json(job);
};

const updateJob = async (req, res) => {
    const updated = await Job.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.id },
        req.body,
        { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found or not authorized" });
    res.json(updated);
};

const deleteJob = async (req, res) => {
    const deleted = await Job.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deleted) return res.status(404).json({ message: "Not found or not authorized" });
    res.json({ message: "Deleted" });
};

module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
};