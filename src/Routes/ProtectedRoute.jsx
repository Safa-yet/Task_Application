import { Navigate } from "react-router";
import { useAuth } from "../Component/auth/hooks/useAuth";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-white">
        <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="text-slate-400 font-medium animate-pulse">Loading secure session...</p>
      </div>
    );
  }

  if (!user) {
    // Redirect to sign in if not authenticated
    return <Navigate to="/auth/signin" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to home if unauthorized
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
