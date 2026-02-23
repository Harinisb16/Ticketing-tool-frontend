// import { Navigate, Outlet } from "react-router-dom";

// interface RoleRouteProps {
//   allowedRoles: string[];
// }

// const RoleRoute = ({ allowedRoles }: RoleRouteProps) => {
//   const userData = localStorage.getItem("user");

//   if (!userData) return <Navigate to="/" replace />;

//   const user = JSON.parse(userData);

//   // Handles both: { role: "Admin" } OR { role: { role: "Admin" } }
//   const role = user?.role?.role || user?.role;

//   if (!allowedRoles.includes(role)) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return <Outlet />;
// };

// export default RoleRoute;

// import { Navigate, Outlet } from "react-router-dom";

// interface RoleRouteProps {
//   allowedRoles: string[];
// }

// const RoleRoute = ({ allowedRoles }: RoleRouteProps) => {
//   const userStr = localStorage.getItem("user");

//   if (!userStr) {
//     return <Navigate to="/" replace />;
//   }

//   const user = JSON.parse(userStr);
//   const userRole = user.role;

//   if (!allowedRoles.includes(userRole)) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return <Outlet />;
// };

// export default RoleRoute;

import { Navigate, Outlet } from "react-router-dom";

interface RoleRouteProps {
  allowedRoles: string[];
}

const RoleRoute = ({ allowedRoles }: RoleRouteProps) => {
  const userStr = localStorage.getItem("user");

  if (!userStr) {
    return <Navigate to="/" replace />;
  }

  const user = JSON.parse(userStr);

  // 🔥 normalize role
  const userRole = String(user.role).toLowerCase();

  const normalizedAllowedRoles = allowedRoles.map(role =>
    role.toLowerCase()
  );

  if (!normalizedAllowedRoles.includes(userRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
