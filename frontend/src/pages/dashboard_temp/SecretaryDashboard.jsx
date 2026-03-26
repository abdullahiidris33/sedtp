import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatCard from "../../components/Dashboard/StatCard";
import SectionCard from "../../components/Dashboard/SectionCard";
import EmptyState from "../../components/Dashboard/EmptyState";

function SecretaryDashboard() {
  const [stats, setStats] = useState({
    schools: 0,
    teachers: 0,
    attendance: 0,
    reports: 0,
  });

  const [schools, setSchools] = useState([]);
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
        const [schoolsRes, teachersRes, attendanceRes, infraRes] =
          await Promise.all([
            api.get("/schools/schools/"),
            api.get("/hr/teacher-profiles/"),
            api.get("/attendance/attendance/"),
            api.get("/infrastructure/infrastructure-reports/"),
          ]);

        setStats({
          schools: getCount(schoolsRes.data),
          teachers: getCount(teachersRes.data),
          attendance: getCount(attendanceRes.data),
          reports: getCount(infraRes.data),
        });

        setSchools(getList(schoolsRes.data).slice(0, 5));
      } catch (error) {
        console.log("Secretary dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <div className="container-fluid">
      <h2 className="fw-bold">Secretary Dashboard</h2>
      <p className="text-muted">LGA education monitoring and local reporting.</p>

      <div className="row">
        <StatCard title="Schools in LGA" value={stats.schools} />
        <StatCard title="Teachers in LGA" value={stats.teachers} />
        <StatCard title="Attendance Records" value={stats.attendance} />
        <StatCard title="Reports Submitted" value={stats.reports} />
      </div>

      <SectionCard title="Schools Under This LGA">
        {schools.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="list-group list-group-flush">
            {schools.map((school) => (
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

export default SecretaryDashboard;