import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function GovernorDashboard() {
  const [stats, setStats] = useState({
    schools: 0,
    teachers: 0,
    attendance: 0,
    infrastructure: 0,
  });

  const [schoolsList, setSchoolsList] = useState([]);
  const [attendanceList, setAttendanceList] = useState([]);
  const [infrastructureList, setInfrastructureList] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b", "#7c3aed"];

  const getCount = (data) => {
    if (!data) return 0;
    if (Array.isArray(data)) return data.length;
    if (typeof data.count === "number") return data.count;
    if (Array.isArray(data.results)) return data.results.length;
    return 0;
  };

  const getList = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
  };

  const buildSchoolsPerLga = (schools) => {
    const map = {};
    schools.forEach((school) => {
      const lgaName = school?.lga_name || school?.lga?.name || "Unknown LGA";
      map[lgaName] = (map[lgaName] || 0) + 1;
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  };

  const buildAttendancePerSchool = (attendance) => {
    const map = {};
    attendance.forEach((record) => {
      const schoolName =
        record?.school_name ||
        record?.school?.name ||
        `School ${record?.school || "Unknown"}`;

      map[schoolName] = (map[schoolName] || 0) + 1;
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  };

  const buildInfrastructureData = (reports) => {
    const map = {};
    reports.forEach((item) => {
      const key = item?.issue_type || item?.status || "Other";
      map[key] = (map[key] || 0) + 1;
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          schoolsRes,
          teachersRes,
          attendanceRes,
          infrastructureRes,
        ] = await Promise.all([
          api.get("/schools/schools/"),
          api.get("/hr/teacher-profiles/"),
          api.get("/attendance/attendance/"),
          api.get("/infrastructure/infrastructure-reports/"),
        ]);

        const schoolsData = schoolsRes.data;
        const teachersData = teachersRes.data;
        const attendanceData = attendanceRes.data;
        const infrastructureData = infrastructureRes.data;

        setStats({
          schools: getCount(schoolsData),
          teachers: getCount(teachersData),
          attendance: getCount(attendanceData),
          infrastructure: getCount(infrastructureData),
        });

        setSchoolsList(getList(schoolsData));
        setAttendanceList(getList(attendanceData));
        setInfrastructureList(getList(infrastructureData));
      } catch (error) {
        console.log("Governor dashboard error:", error);
        console.log("Response:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const schoolsPerLgaData = buildSchoolsPerLga(schoolsList);
  const attendancePerSchoolData = buildAttendancePerSchool(attendanceList);
  const infrastructurePieData = buildInfrastructureData(infrastructureList);

  const overviewData = [
    { name: "Schools", value: stats.schools },
    { name: "Teachers", value: stats.teachers },
    { name: "Attendance", value: stats.attendance },
    { name: "Infrastructure", value: stats.infrastructure },
  ];

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: "#0f172a" }}>
          Governor Dashboard
        </h2>
        <p className="text-muted mb-0">
          Statewide education monitoring and executive overview.
        </p>
      </div>

      {loading ? (
        <div className="alert alert-info border-0 shadow-sm rounded-4">
          Loading dashboard data...
        </div>
      ) : (
        <>
          <div className="row g-4 mb-4">
            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <div className="mb-2 text-muted">Total Schools</div>
                  <h3 className="fw-bold">{stats.schools}</h3>
                  <small className="text-success">Across the state</small>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <div className="mb-2 text-muted">Total Teachers</div>
                  <h3 className="fw-bold">{stats.teachers}</h3>
                  <small className="text-primary">Registered profiles</small>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <div className="mb-2 text-muted">Attendance Records</div>
                  <h3 className="fw-bold">{stats.attendance}</h3>
                  <small className="text-warning">All submitted records</small>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <div className="mb-2 text-muted">Infrastructure Issues</div>
                  <h3 className="fw-bold">{stats.infrastructure}</h3>
                  <small className="text-danger">Reported cases</small>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h5 className="mb-3">State Overview</h5>
                  <div style={{ width: "100%", height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={overviewData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h5 className="mb-3">Quick Summary</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between px-0">
                      <span>Total Schools</span>
                      <strong>{stats.schools}</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0">
                      <span>Total Teachers</span>
                      <strong>{stats.teachers}</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0">
                      <span>Attendance Records</span>
                      <strong>{stats.attendance}</strong>
                    </li>
                    <li className="list-group-item d-flex justify-content-between px-0">
                      <span>Infrastructure Issues</span>
                      <strong>{stats.infrastructure}</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body">
                  <h5 className="mb-3">Schools per LGA</h5>
                  <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={schoolsPerLgaData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          angle={-20}
                          textAnchor="end"
                          height={70}
                        />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#16a34a" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body">
                  <h5 className="mb-3">Attendance per School</h5>
                  <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attendancePerSchoolData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          angle={-20}
                          textAnchor="end"
                          height={70}
                        />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h5 className="mb-3">Infrastructure Distribution</h5>
                  <div style={{ width: "100%", height: 320 }}>
                    {infrastructurePieData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={infrastructurePieData}
                            dataKey="value"
                            nameKey="name"
                            outerRadius={100}
                            label
                          >
                            {infrastructurePieData.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <p className="text-muted">No infrastructure data available.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h5 className="mb-3">Recent Infrastructure Reports</h5>
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>School</th>
                          <th>Issue Type</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {infrastructureList.length > 0 ? (
                          infrastructureList.slice(0, 6).map((item, index) => (
                            <tr key={item.id || index}>
                              <td>{index + 1}</td>
                              <td>
                                {item.school_name ||
                                  item.school?.name ||
                                  "Unknown School"}
                              </td>
                              <td>{item.issue_type || "N/A"}</td>
                              <td>
                                <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                                  {item.status || "Pending"}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="text-center text-muted">
                              No infrastructure reports available
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-12">
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0">List of Schools</h5>
                    <span className="badge bg-primary rounded-pill px-3 py-2">
                      {schoolsList.length} Schools
                    </span>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                      <thead
                        style={{
                          background: "#0f172a",
                          color: "#fff",
                        }}
                      >
                        <tr>
                          <th>#</th>
                          <th>School Name</th>
                          <th>LGA</th>
                          <th>Code</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {schoolsList.length > 0 ? (
                          schoolsList.map((school, index) => (
                            <tr key={school.id || index}>
                              <td>{index + 1}</td>
                              <td>{school.name || "Unnamed School"}</td>
                              <td>
                                {school.lga_name ||
                                  school.lga?.name ||
                                  "Unknown LGA"}
                              </td>
                              <td>{school.code || school.school_code || "N/A"}</td>
                              <td>
                                <span className="badge bg-success rounded-pill px-3 py-2">
                                  Active
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center text-muted">
                              No schools available
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default GovernorDashboard;