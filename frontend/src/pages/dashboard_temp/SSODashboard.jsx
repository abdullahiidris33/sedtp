import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatCard from "../../components/Dashboard/StatCard";
import SectionCard from "../../components/Dashboard/SectionCard";
import EmptyState from "../../components/Dashboard/EmptyState";

function SSODashboard() {
  const [stats, setStats] = useState({
    schools: 0,
    supervision: 0,
    infrastructure: 0,
  });

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCount = (data) => {
    if (!data) return 0;
    if (Array.isArray(data)) return data.length;
    if (typeof data.count === "number") return data.count;
    if (Array.isArray(data.results)) return data.results.length;
    return 0;
  };

  const getList = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [schoolsRes, supervisionRes, infraRes] = await Promise.all([
          api.get("/schools/schools/"),
          api.get("/supervision/supervision-reports/"),
          api.get("/infrastructure/infrastructure-reports/"),
        ]);

        setStats({
          schools: getCount(schoolsRes.data),
          supervision: getCount(supervisionRes.data),
          infrastructure: getCount(infraRes.data),
        });

        setReports(getList(supervisionRes.data).slice(0, 5));
      } catch (error) {
        console.log("SSO dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <div className="container-fluid">
      <h2 className="fw-bold">SSO Dashboard</h2>
      <p className="text-muted">
        Field supervision, monitoring, and support activities.
      </p>

      <div className="row">
        <StatCard title="Schools Assigned" value={stats.schools} />
        <StatCard title="Supervision Reports" value={stats.supervision} />
        <StatCard title="Infrastructure Issues" value={stats.infrastructure} />
      </div>

      <SectionCard title="Recent Supervision Reports">
        {reports.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="list-group list-group-flush">
            {reports.map((item) => (
              <li key={item.id} className="list-group-item px-0">
                Supervision report #{item.id}
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}

export default SSODashboard;