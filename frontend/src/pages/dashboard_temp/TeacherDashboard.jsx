import { useEffect, useState } from "react";
import api from "../../api/axios";
import StatCard from "../../components/Dashboard/StatCard";
import SectionCard from "../../components/Dashboard/SectionCard";
import EmptyState from "../../components/Dashboard/EmptyState";

function TeacherDashboard() {
  const [stats, setStats] = useState({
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
        const [attendanceRes, infraRes] = await Promise.all([
          api.get("/attendance/attendance/"),
          api.get("/infrastructure/infrastructure-reports/"),
        ]);

        setStats({
          attendance: getCount(attendanceRes.data),
          reports: getCount(infraRes.data),
        });

        setAttendanceList(getList(attendanceRes.data).slice(0, 5));
      } catch (error) {
        console.log("Teacher dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <div className="container-fluid">
      <h2 className="fw-bold">Teacher Dashboard</h2>
      <p className="text-muted">Personal profile and attendance overview.</p>

      <div className="row">
        <StatCard title="My Attendance" value={stats.attendance} />
        <StatCard title="My School Reports" value={stats.reports} />
      </div>

      <SectionCard title="Recent Attendance History">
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

export default TeacherDashboard;