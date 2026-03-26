// import { Navigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import { getStoredUser, getRoleName } from "../utils/roleUtils";

// // Import dashboards
// import GovernorDashboard from "./dashboard_temp/GovernorDashboard";
// import ChairmanDashboard from "./dashboard_temp/ChairmanDashboard";
// import SecretaryDashboard from "./dashboard_temp/SecretaryDashboard";
// import SSODashboard from "./dashboard_temp/SSODashboard";
// import PrincipalDashboard from "./dashboard_temp/PrincipalDashboard";
// import TeacherDashboard from "./dashboard_temp/TeacherDashboard";

// function Dashboard() {
//   const user = getStoredUser();
//   const roleName = getRoleName();

//   if (!user) {
//     return <Navigate to="/" />;
//   }

//   const renderDashboard = () => {
//     switch (roleName) {
//       case "governor":
//         return <GovernorDashboard />;
//       case "chairman":
//         return <ChairmanDashboard />;
//       case "secretary":
//         return <SecretaryDashboard />;
//       case "sso":
//         return <SSODashboard />;
//       case "principal":
//         return <PrincipalDashboard />;
//       case "teacher":
//         return <TeacherDashboard />;
//       default:
//         return (
//           <div className="container-fluid">
//             <h2 className="fw-bold">Dashboard</h2>
//             <p className="text-muted">No dashboard available for this role.</p>
//             <p>Role: {roleName || "Unknown"}</p>
//           </div>
//         );
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="d-flex">
//         <Sidebar />
//         <div style={{ flex: 1, padding: "20px" }}>
//           <div className="mb-4">
//             <h4 className="fw-bold">Welcome, {user?.username || "User"}</h4>
//             <small className="text-muted">Role: {roleName}</small>
//           </div>

//           {renderDashboard()}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Dashboard;
// // import Navbar from "../components/Navbar";
// // import Sidebar from "../components/Sidebar";

// // function Dashboard() {
// //   return (
// //     <>
// //       <Navbar />
// //       <div className="d-flex">
// //         <Sidebar />
// //         <div style={{ padding: "40px", flex: 1 }}>
// //           <h1>Dashboard is working</h1>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// // export default Dashboard;
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getStoredUser, getRoleName } from "../utils/roleUtils";

import GovernorDashboard from "./dashboard_temp/GovernorDashboard";
import ChairmanDashboard from "./dashboard_temp/ChairmanDashboard";
import SecretaryDashboard from "./dashboard_temp/SecretaryDashboard";
import SSODashboard from "./dashboard_temp/SSODashboard";
import PrincipalDashboard from "./dashboard_temp/PrincipalDashboard";
import TeacherDashboard from "./dashboard_temp/TeacherDashboard";

function Dashboard() {
  const user = getStoredUser();
  const roleName = getRoleName();

  if (!user) {
    return <Navigate to="/" />;
  }

  const renderDashboard = () => {
    switch (roleName) {
      case "governor":
        return <GovernorDashboard />;
      case "chairman":
        return <ChairmanDashboard />;
      case "secretary":
        return <SecretaryDashboard />;
      case "sso":
        return <SSODashboard />;
      case "principal":
        return <PrincipalDashboard />;
      case "teacher":
        return <TeacherDashboard />;
      default:
        return (
          <div className="p-4">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body">
                <h3>No dashboard available for this role.</h3>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">{renderDashboard()}</main>
      </div>
    </div>
  );
}

export default Dashboard;