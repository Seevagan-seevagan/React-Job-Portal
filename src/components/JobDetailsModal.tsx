
import React from "react";
import type { Job } from "../types/jobTypes";

type Props = {
  job: Job | null;
  onClose: () => void;
};

const JobDetailsModal: React.FC<Props> = ({ job, onClose }) => {
  if (!job) return null;
  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{job.title} — {job.company}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p><strong>Experience:</strong> {job.experience} year(s)</p>
            <p><strong>Skills:</strong> {job.skills}</p>
            <p><strong>Description:</strong></p>
            <p>{job.description}</p>
            {job.applied && job.applicant ? (
              <div className="alert alert-success mt-3">
                <strong>Applied by:</strong> {job.applicant.firstName} {job.applicant.lastName} — {job.applicant.email}
              </div>
            ) : null}
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsModal;
