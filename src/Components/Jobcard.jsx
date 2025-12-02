import { useEffect, useRef, useState } from "react";
import Papa from "papaparse";

function JobCard() {
  const [allJobs, setAllJobs] = useState([]);
  const [visibleJobs, setVisibleJobs] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 20;

  const loadMoreRef = useRef(null);

  // inside JobCard component
  useEffect(() => {
    let aborted = false;
    const controller = new AbortController();
    const signal = controller.signal;

    async function loadCsv() {
      try {
        setLoading(true);

        // cache-bust to avoid stale cached responses during dev
        //const url = `/archive/jobs.csv?cb=${Date.now()}`;
        const url = `${import.meta.env.BASE_URL}jobs.csv?cb=${Date.now()}`;

        const res = await fetch(url, { signal });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const csvText = await res.text();

        // parse with PapaParse and log parse errors
        const parsed = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
        });

        if (parsed.errors.length > 0)
          console.log("Parse errors (first 5):", parsed.errors.slice(0, 5));

        // Show first row keys so we can verify header names exactly
        if (parsed.data.length > 0) {
          console.log(
            "First row keys:",
            Object.keys(parsed.data[0]).slice(0, 20)
          );
        }

        const cleanData = parsed.data.filter((row) => {
          // robust check for presence of job title under various header casings/spaces
          return (
            row["Job Title"] ||
            row["JobTitle"] ||
            row["job title"] ||
            row["Job_Title"] ||
            row["Job Id"] // fallback if titles not present
          );
        });

        if (!aborted) {
          setAllJobs(cleanData);
          setVisibleJobs(cleanData.slice(0, itemsPerPage));
          setHasMore(cleanData.length > itemsPerPage);
        }
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("CSV fetch aborted");
        } else {
          console.error("Error loading CSV:", err);
        }
      } finally {
        if (!aborted) setLoading(false);
      }
    }

    loadCsv();

    return () => {
      aborted = true;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // useEffect(() => {
  //   fetch("/archive/jobs.csv")
  //     .then((res) => {
  //       console.log("Fetch status:", res.status);
  //       return res.text();
  //     })
  //     .then((csvText) => {
  //       console.log("CSV Loaded:");
  //       const parsed = Papa.parse(csvText, {
  //         header: true,
  //         skipEmptyLines: true,
  //       });
  //       console.log("Parsed data:", parsed.data.slice(0, 5));
  //       const cleanData = parsed.data.filter((row) => row["Job Title"]);
  //       console.log("Cleaned data length:", cleanData.length);
  //       setAllJobs(cleanData);
  //       setVisibleJobs(cleanData.slice(0, itemsPerPage));
  //     })
  //     .catch((err) => console.error("Error loading CSV:", err));
  // }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreJobs();
        }
      },
      { threshold: 1 }
    );

    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading, visibleJobs]);

  const loadMoreJobs = () => {
    if (loading) return;
    setLoading(true);

    setTimeout(() => {
      const newCount = visibleJobs.length + itemsPerPage;
      const newJobs = allJobs.slice(0, newCount);
      setVisibleJobs(newJobs);
      setHasMore(newJobs.length < allJobs.length);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="mx-auto max-w-5xl mb-10">
      {visibleJobs.length === 0 && (
        <p className="text-gray-600 text-center">Loading...</p>
      )}

      <div className="flex flex-col gap-4">
        {visibleJobs.length > 0 ? (
          visibleJobs.map((job, index) => {
            const skills =
              job["skills"]
                ?.split(/[,|]/)
                .map((s) => s.trim())
                .filter(Boolean) || [];

            return (
              <div
                key={index}
                className="flex justify-between items-start px-6 py-4 rounded-xl border border-gray-300 shadow-md hover:border-blue-400 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-200"
              >
                <div className="flex flex-col items-start gap-2">
                  <h2>{job["Job Title"] || "Untitled Role"}</h2>
                  <p className="text-gray-600">
                    Company: {job["Company"] || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    {job["Work Type"] || "Full-time"} •{" "}
                    {job["Experience"] || "Not specified"} •{" "}
                    {job["Salary Range"] || "Not mentioned"}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {skills.length > 0 ? (
                      skills.map((skill, i) => (
                        <span
                          key={i}
                          className="text-gray-700 border border-gray-500 px-2 py-1 rounded-md text-sm"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">No skills listed</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button className="border border-blue-500 text-blue-600 px-4 py-2 rounded-2xl hover:bg-blue-600 hover:text-white transition">
                    Apply
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500">No jobs found</p>
        )}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-6">
          <button
            onClick={loadMoreJobs}
            ref={loadMoreRef}
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 transition"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}

export default JobCard;
