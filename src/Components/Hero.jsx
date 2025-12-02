import JobCard from "./Jobcard";
import SearchJobs from "./search";

const Hero = () => {
  return (
    <>
      <div className="container-fluid my-5 main-content flex-grow-1 d-flex flex-column h-100 text-center text-bg-white">
        {" "}
        <h1>Search For Jobs</h1>
      </div>
      <SearchJobs></SearchJobs>
      <JobCard></JobCard>
    </>
  );
};

export default Hero;
