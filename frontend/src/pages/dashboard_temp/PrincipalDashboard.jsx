import { useEffect, useState } from "react";
import api from "../../api/axios";

import StatCard from "../../components/Dashboard/StatCard";
import SectionCard from "../../components/Dashboard/SectionCard";
import EmptyState from "../../components/Dashboard/EmptyState";

function PrincipalDashboard() {
  const [stats, setStats] = useState({
    teachers: 0,
    attendance: 0,
    reports: 0,
  });

  const [attendanceList, setAttendanceList] = useState([]);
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
        const [teachersRes, attendanceRes, infraRes] = await Promise.all([
          api.get("/hr/teacher-profiles/"),
          api.get("/attendance/attendance/"),
          api.get("/infrastructure/infrastructure-reports/"),
        ]);

        setStats({
          teachers: getCount(teachersRes.data),
          attendance: getCount(attendanceRes.data),
          reports: getCount(infraRes.data),
        });

        setAttendanceList(getList(attendanceRes.data).slice(0, 5));
      } catch (error) {
        console.log("Principal dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <div className="container-fluid">
      <h2 className="fw-bold">Principal Dashboard</h2>
      <p className="text-muted">
        School management, teacher attendance, and reports.
      </p>

      <div className="row">
        <StatCard title="Teachers in School" value={stats.teachers} />
        <StatCard title="Attendance Records" value={stats.attendance} />
        <StatCard title="School Reports" value={stats.reports} />
      </div>

      <SectionCard title="Recent Attendance Activity">
        {attendanceList.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="list-group list-group-flush">
            {attendanceList.map((item) => (
              <li key={item.id} className="list-group-item px-0">
                Attendance record #{item.id}
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}

export default PrincipalDashboard;