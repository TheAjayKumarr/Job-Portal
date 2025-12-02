import "bootstrap/dist/css/bootstrap.min.css";
// import jobOfferImg from "../assets/Accepting_a_job_offer_professionally_de4e4662e4.jpg";
import { useNavigate } from "react-router-dom";

const CoverPage = () => {
  const navigate = useNavigate();
  const handleSearchButton = () => {
    navigate("/jobs");
  };
  return (
    <div className="container-fluid d-flex flex-column h-100 text-center text-bg-white main-content  ">
      <div className=" d-flex w-100 h-100 p-3 mx-auto flex-column min-h-screen">
        {/* Main */}
        <main className="px-3 my-5">
          <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center">
            <div className="col-lg-8 p-3 p-lg-5 pt-lg-3 mx-auto text-center">
              {/* Main Heading */}
              <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
                Find Your Dream Job, Faster.
              </h1>

              {/* Subheading */}
              <p className="lead mb-4">
                Discover thousands of job opportunities across top companies and
                industries. Connect directly with employers and take the next
                step in your career journey.
              </p>

              {/* Action Buttons */}
              <div className="d-flex justify-content-center gap-3 mb-5">
                <button
                  type="button"
                  className="btn btn-primary btn-lg px-4 fw-bold"
                  onClick={handleSearchButton}
                >
                  Search Jobs
                </button>
                <button
                  type="button"
                  className="btn btn-outline-primary btn-lg px-4"
                >
                  Post a Job
                </button>
              </div>

              {/* Feature Highlights */}
              <div className="row mt-5 text-start">
                <div className="col-md-4 mb-4">
                  <div className="p-4 border rounded-4 shadow-sm h-100">
                    <h4 className="fw-semibold text-primary">
                      Verified Employers
                    </h4>
                    <p className="text-muted mb-0">
                      We partner only with trusted companies to bring you
                      genuine and verified job listings.
                    </p>
                  </div>
                </div>
                <div className="col-md-4 mb-4">
                  <div className="p-4 border rounded-4 shadow-sm h-100">
                    <h4 className="fw-semibold text-primary">Smart Search</h4>
                    <p className="text-muted mb-0">
                      Use intelligent filters and personalized recommendations
                      to find the best matches for your skills.
                    </p>
                  </div>
                </div>
                <div className="col-md-4 mb-4">
                  <div className="p-4 border rounded-4 shadow-sm h-100">
                    <h4 className="fw-semibold text-primary">
                      Career Insights
                    </h4>
                    <p className="text-muted mb-0">
                      Get market insights, salary trends, and interview tips to
                      prepare better for your dream role.
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional Section */}
              <div className="mt-5">
                <h3 className="fw-bold text-body-emphasis">Why Choose Us?</h3>
                <p className="text-muted mx-auto col-lg-8">
                  Our platform connects job seekers with top employers using
                  AI-driven recommendations and real-time analytics. Whether
                  you're a fresher or an experienced professional, we help you
                  find the job that fits *you*.
                </p>
              </div>

              {/* Final CTA */}
              <div className="mt-4">
                <button
                  type="button"
                  className="btn btn-success btn-lg px-5 py-2"
                  onClick={handleSearchButton}
                >
                  Start Exploring Now
                </button>
              </div>
            </div>

            {/* <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
              <img
                className="rounded-lg-3"
                src={jobOfferImg}
                alt="Job Offer"
                width="720"
              />
            </div> */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CoverPage;
