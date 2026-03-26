import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatCard from "../../components/Dashboard/StatCard";
import SectionCard from "../../components/Dashboard/SectionCard";
import EmptyState from "../../components/Dashboard/EmptyState";

function ChairmanDashboard() {
  const [stats, setStats] = useState({
    lgas: 0,
    schools: 0,
    reports: 0,
  });

  const [recentSchools, setRecentSchools] = useState([]);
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
        const [lgasRes, schoolsRes, infraRes] = await Promise.all([
          api.get("/schools/lgas/"),
          api.get("/schools/schools/"),
          api.get("/infrastructure/infrastructure-reports/"),
        ]);

        setStats({
          lgas: getCount(lgasRes.data),
          schools: getCount(schoolsRes.data),
          reports: getCount(infraRes.data),
        });

        setRecentSchools(getList(schoolsRes.data).slice(0, 5));
      } catch (error) {
        console.log("Chairman dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <div className="container-fluid">
      <h2 className="fw-bold">Chairman Dashboard</h2>
      <p className="text-muted">SUBEB operational oversight across the state.</p>

      <div className="row">
        <StatCard title="LGAs Covered" value={stats.lgas} />
        <StatCard title="Schools Monitored" value={stats.schools} />
        <StatCard title="Reports Reviewed" value={stats.reports} />
      </div>

      <SectionCard title="Schools Overview">
        {recentSchools.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="list-group list-group-flush">
            {recentSchools.map((school) => (
              <li key={school.id} className="list-group-item px-0">
                {school.name || `School #${school.id}`}
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}

export default ChairmanDashboard;