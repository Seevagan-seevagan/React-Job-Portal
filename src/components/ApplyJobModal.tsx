
import React, { useState } from "react";
import type { ApplyForm } from "../types/jobTypes";

type Props = {
  jobTitle: string | null;
  onSubmit: (form: ApplyForm) => void;
  onClose: () => void;
};

const ApplyJobModal: React.FC<Props> = ({ jobTitle, onSubmit, onClose }) => {
  const [form, setForm] = useState<ApplyForm>({ firstName: "", lastName: "", email: "", about: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else {
      const re = /^\S+@\S+\.\S+$/;
      if (!re.test(form.email)) e.email = "Enter a valid email";
    }
    if (!form.about.trim()) e.about = "About me is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.4)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Apply for: {jobTitle}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">First Name</label>
                <input className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
                {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Last Name</label>
                <input className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
                {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">About Me</label>
                <textarea className={`form-control ${errors.about ? "is-invalid" : ""}`} rows={3}
                  value={form.about}
                  onChange={(e) => setForm({ ...form, about: e.target.value })}
                />
                {errors.about && <div className="invalid-feedback">{errors.about}</div>}
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Submit Application</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyJobModal;
