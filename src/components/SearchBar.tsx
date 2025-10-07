
import React from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setSearchTerm } from "../features/jobs/jobsSlice";

const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.jobs.searchTerm);

  return (
    <div className="mb-3">
      <div className="input-group">
        <input
          value={search}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          type="text"
          className="form-control"
          placeholder="Search by job title..."
        />
        <button
          className="btn btn-success border-radious-4"
          onClick={() => dispatch(setSearchTerm(""))}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
