
import { useEffect, useState } from "react";

function GitHubUpdates() {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/search/repositories?q=computer+repair+OR+electronics+repair&sort=stars&order=desc&per_page=10"
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve GitHub data.");
        }

        const data = await response.json();
        setRepositories(data.items || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepositories();
  }, []);

  return (
    <div>
      <h2 className="fw-bold mb-4">GitHub Technology Updates</h2>

      <p className="text-secondary">
        Discover technology projects and electronics repair resources
        from GitHub.
      </p>

      {loading && <p>Loading GitHub projects...</p>}

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        {repositories.map((repo) => (
          <div className="col-md-6" key={repo.id}>
            <div className="card shadow-sm border-0 p-3 h-100">
              <h5 className="fw-bold">{repo.name}</h5>

              <p className="text-secondary">
                {repo.description || "No description available."}
              </p>

              <p>
                <strong>Language:</strong>{" "}
                {repo.language || "Not specified"}
              </p>

              <p>
                <strong>Stars:</strong> ⭐ {repo.stargazers_count}
              </p>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-primary mt-auto"
              >
                View GitHub Project
              </a>
            </div>
          </div>
        ))}
      </div>

      {!loading && !error && repositories.length === 0 && (
        <p>No GitHub projects found.</p>
      )}
    </div>
  );
}

export default GitHubUpdates;
