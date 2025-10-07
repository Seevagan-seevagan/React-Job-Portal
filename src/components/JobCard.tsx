
import React from "react";
import type { Job } from "../types/jobTypes";

type Props = {
  job: Job;
  onView: (id: string) => void;
  onApply: (id: string) => void;
};

const JobCard: React.FC<Props> = ({ job, onView, onApply }) => {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5
          style={{ cursor: "pointer" }}
          className="card-title text-primary"
          onClick={() => onView(job.id)}
        >
          {job.title}
        </h5>
        <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
        <p className="mb-2">Experience: {job.experience} year(s)</p>
        <div className="mb-2">
          {job.skills.split(",").map((s, i) => (
            <span key={i} className="badge bg-secondary me-1">
              {s.trim()}
            </span>
          ))}
        </div>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <div>
            {job.applied ? <span className="badge bg-success">Applied</span> : null}
          </div>
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => onApply(job.id)}
            disabled={!!job.applied}
          >
            {job.applied ? "Already Applied" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
