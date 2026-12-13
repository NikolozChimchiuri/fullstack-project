import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const savedUser = localStorage.getItem("user");
  return savedUser ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;