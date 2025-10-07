import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Job, ApplyForm } from "../../types/jobTypes";
import { jobData } from "./jobData";

interface JobsState {
  jobs: Job[];
  searchTerm: string;
}

const initialState: JobsState = {
  jobs: jobData,
  searchTerm: "",
};

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    applyForJob: (state, action: PayloadAction<{ jobId: string; applicant: ApplyForm }>) => {
      const { jobId, applicant } = action.payload;
      const job = state.jobs.find((j) => j.id === jobId);
      if (job) {
        job.applied = true;
        job.applicant = applicant;
      }
    },
  },
});

export const { setSearchTerm, applyForJob } = jobsSlice.actions;
export default jobsSlice.reducer;
