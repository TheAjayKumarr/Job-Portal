const SearchJobs = () => {
  return (
    <div className="flex my-10 justiyfy-center ">
      <select
        name="Job Role"
        id="1"
        className="py-3 pl-4 bg-zinc-200 font-semibold rounded-md"
        style={{ width: "15rem" }}
      >
        <option value="" selected hidden disabled>
          Job Role
        </option>
        <option value="iOS Developer">iOs Developer</option>
        <option value="iOS Developer">iOs Developer</option>
        <option value="FrontEnd Developer">FrontEnd Developer</option>
        <option value="Backend Developer">Backend Developer</option>
        <option value="Android Developer">Android Developer</option>
        <option value="FullStack Developer">Fullstack Developer</option>
      </select>
      <select
        name="Job Role"
        id="4"
        className=" py-3 pl-4 bg-zinc-200 font-semibold rounded-md"
        style={{ width: "15rem" }}
      >
        <option value="" selected hidden disabled>
          Job Type
        </option>
        <option value="Full Time">Full Time</option>
        <option value="Part Time">Part Time</option>
        <option value="Contract">Contract</option>
        <option value="Intern">Intern</option>
      </select>
      <select
        name="Job Role"
        id="2"
        className="w-64 py-3 pl-4 bg-zinc-200 font-semibold rounded-md"
        style={{ width: "15rem" }}
      >
        <option value="" selected hidden disabled>
          Location
        </option>
        <option value="Remote">Remote</option>
        <option value="In-Office">In-Office</option>
        <option value="Hybrid">Hybrid</option>
      </select>
      <select
        name="Job Role"
        id="3"
        className="w-64 py-3 pl-4 bg-zinc-200 font-semibold rounded-md"
        style={{ width: "15rem" }}
      >
        <option value="" selected hidden disabled>
          Experience
        </option>
        <option value="Fresher">Fresher</option>
        <option value="Entry Level">Entry Level</option>
        <option value="Mid Level">Mid Level</option>
        <option value="Professional Level">Professional Level</option>
        <option value="Senior Level">Senior Level</option>
      </select>
      <button
        type="button"
        className="btn btn-primary  fw-bold w-64 py-3 font-semibold rounded-md"
        style={{ width: "15rem" }}
      >
        Search
      </button>
    </div>
  );
};

export default SearchJobs;
