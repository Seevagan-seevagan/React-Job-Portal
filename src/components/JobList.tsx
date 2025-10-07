
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import JobCard from "./JobCard";
import JobDetailsModal from "./JobDetailsModal";
import ApplyJobModal from "./ApplyJobModal";
import SearchBar from "./SearchBar";
import { applyForJob } from "../features/jobs/jobsSlice";
import type { Job } from "../types/jobTypes";

const JobList: React.FC = () => {
  const dispatch = useAppDispatch();
  const jobs = useAppSelector((s) => s.jobs.jobs);
  const searchTerm = useAppSelector((s) => s.jobs.searchTerm);

  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [applyForId, setApplyForId] = useState<string | null>(null);

  const filtered = jobs.filter((j) => j.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleApplySubmit = (form: any) => {
    if (!applyForId) return;
    dispatch(applyForJob({ jobId: applyForId, applicant: form }));
    setApplyForId(null);
    alert("Applied successfully ✅");
  };

  const selectedJob: Job | undefined = selectedJobId ? jobs.find((j) => j.id === selectedJobId) : undefined;
  const applyJobTitle = applyForId ? jobs.find((j) => j.id === applyForId)?.title ?? null : null;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Job Portal</h2>
        <div style={{ minWidth: 260 }}>
          <SearchBar />
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {filtered.map((job) => (
          <div key={job.id} className="col">
            <JobCard
              job={job}
              onView={(id) => setSelectedJobId(id)}
              onApply={(id) => setApplyForId(id)}
            />
          </div>
        ))}
      </div>

      {selectedJobId && (
        <JobDetailsModal job={selectedJob ?? null} onClose={() => setSelectedJobId(null)} />
      )}

      {applyForId && (
        <ApplyJobModal jobTitle={applyJobTitle} onSubmit={handleApplySubmit} onClose={() => setApplyForId(null)} />
      )}

      <div className="mt-4 text-muted small">
        <div>Note: Data is local only (no backend). After submitting, job will be marked <span className="badge bg-success">Applied</span>.</div>
      </div>
    </div>
  );
};

export default JobList;
