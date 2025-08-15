import { Navigate } from "react-router-dom";
import { useCookies } from "react-cookie";

const ProtectedRoute = ({ children, reverse = false }) => {
  const [cookies] = useCookies(["user"]);
  const token = cookies.user;

  // reverse = true → for /login and /signup
  if (reverse) {
    return token ? <Navigate to="/dashboard" replace /> : children;
  }

  // normal protected route
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
