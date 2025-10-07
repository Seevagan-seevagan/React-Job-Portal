// src/App.tsx
import JobList from "./components/JobList";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <div className="bg-light min-vh-100">
      <JobList />
    </div>
  );
}
