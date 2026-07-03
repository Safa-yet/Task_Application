import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../Component/auth/hooks/useAuth";
import { Link } from "react-router";
import Hero from "./Hero";
const API_URL = "https://server-sage-xi-57.vercel.app/api";
const LandingPage = () => {
  const { user } = useAuth();
  const [request, setRequest] = useState(null);
  const [loadingRequest, setLoadingRequest] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRequestStatus = useCallback(async () => {
    if (!user || user.role !== "User") return;

    setLoadingRequest(true);
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${API_URL}/role-requests/my-request`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setRequest(data);
      }
    } catch (err) {
      console.error("Error fetching request status:", err);
    } finally {
      setLoadingRequest(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRequestStatus();
  }, [fetchRequestStatus]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError("Please provide a reason for the request.");
      return;
    }

    setError("");
    setSuccess("");
    setSubmitting(true);

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:5000/api/role-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reason }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Your promotion request has been submitted successfully!");
        setReason("");
        fetchRequestStatus(); // Reload status
      } else {
        setError(data.message || "Failed to submit request.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Approved":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Rejected":
        return "text-rose-400 bg-rose-500/10 border-rose-500/20";
      default:
        return "text-slate-400 bg-slate-500/10 border-slate-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white pb-20">
      <Hero />

      <div className="max-w-4xl mx-auto px-6 mt-12">
        {/* If user is not logged in */}
        {!user && (
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-8 rounded-2xl text-center shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Secure Role-Based Access Control</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-6">
              Experience dynamic user management and permission gating. Register to request Manager rights and post articles to the platform.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/auth/signup" className="bg-indigo-600 hover:bg-indigo-700 font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-indigo-600/15">
                Get Started
              </Link>
              <Link to="/auth/signin" className="bg-slate-800 hover:bg-slate-700 font-semibold px-6 py-3 rounded-xl transition border border-slate-700">
                Sign In
              </Link>
            </div>
          </div>
        )}

        {/* If user is logged in */}
        {user && (
          <div className="space-y-8">
            {/* User Info Overview */}
            <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold">Welcome, {user.name}!</h2>
                <p className="text-slate-400 text-sm mt-1">Logged in as {user.email}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 text-sm font-medium">Your Role:</span>
                <span className={`px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider ${
                  user.role === "Admin"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : user.role === "Manager"
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                }`}>
                  {user.role}
                </span>
              </div>
            </div>

            {/* Role Actions based on Roles */}
            {user.role === "User" && (
              <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800/80 p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

                <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-indigo-200 to-indigo-400 bg-clip-text text-transparent">
                  Request Manager Privileges
                </h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  Managers gain authorization to write, publish, and delete blog posts using the Posting panel. Submit a justification below for the System Administrator to review.
                </p>

                {loadingRequest ? (
                  <div className="flex items-center gap-3 py-4 text-slate-400">
                    <span className="w-5 h-5 border-2 border-slate-600 border-t-indigo-500 rounded-full animate-spin"></span>
                    <span>Checking current request status...</span>
                  </div>
                ) : request ? (
                  // Show existing request status
                  <div className="space-y-4">
                    <div className="border border-slate-800 bg-slate-950/40 rounded-xl p-5">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Request Status</span>
                        <span className={`px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider border ${getStatusStyle(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm italic">"{request.reason}"</p>
                      <span className="text-[10px] text-slate-500 block mt-3">
                        Submitted on: {new Date(request.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    {request.status === "Pending" && (
                      <div className="bg-amber-500/10 border border-amber-500/20 text-amber-200 p-4 rounded-xl text-sm flex gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Your request is currently in queue. Once approved, your role will be upgraded and you will be able to post articles.</span>
                      </div>
                    )}

                    {request.status === "Rejected" && (
                      <div className="space-y-4">
                        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-200 p-4 rounded-xl text-sm flex gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Your request was rejected. You can submit another justification if you wish.</span>
                        </div>

                        {/* Allow re-submitting if rejected */}
                        <form onSubmit={handleRequestSubmit} className="space-y-4 pt-4 border-t border-slate-800">
                          {error && <p className="text-rose-400 text-sm font-medium">{error}</p>}
                          {success && <p className="text-emerald-400 text-sm font-medium">{success}</p>}

                          <div>
                            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                              New Justification
                            </label>
                            <textarea
                              rows="3"
                              value={reason}
                              onChange={(e) => setReason(e.target.value)}
                              className="w-full bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-xl p-4 text-white outline-none transition"
                              placeholder="Describe why you need Manager access..."
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={submitting}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg cursor-pointer transition active:scale-95 disabled:opacity-50"
                          >
                            {submitting ? "Submitting..." : "Submit New Request"}
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                ) : (
                  // Show form if no request exists
                  <form onSubmit={handleRequestSubmit} className="space-y-4">
                    {error && <p className="text-rose-400 text-sm font-medium">{error}</p>}
                    {success && <p className="text-emerald-400 text-sm font-medium">{success}</p>}

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Justification / Reason
                      </label>
                      <textarea
                        rows="3"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-xl p-4 text-white outline-none transition"
                        placeholder="Describe why you need Manager access..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg cursor-pointer transition active:scale-95 disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Submit Request"}
                    </button>
                  </form>
                )}
              </div>
            )}

            {user.role === "Manager" && (
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="max-w-md">
                  <h3 className="text-xl font-bold text-indigo-400 mb-2">You have Manager Access!</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    You can write new blog posts and publish updates. Head over to the Posting Page using the navigation menu or the shortcut.
                  </p>
                </div>
                <Link to="/posting" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 font-semibold px-6 py-3 rounded-xl transition shadow-lg cursor-pointer text-center w-full md:w-auto">
                  Go to Posting Page
                </Link>
              </div>
            )}

            {user.role === "Admin" && (
              <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="max-w-md">
                  <h3 className="text-xl font-bold text-emerald-400 mb-2">System Administrator Panel</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    You have full access to view, approve, or reject user role change requests, and manage posts. Head over to the Admin Panel.
                  </p>
                </div>
                <Link to="/dashboard" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 font-semibold px-6 py-3 rounded-xl transition shadow-lg cursor-pointer text-center w-full md:w-auto">
                  Go to Admin Panel
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Informational Cards (Workflow overview) */}
        <div className="mt-16">
          <h3 className="text-center font-bold text-xl mb-8 tracking-wide uppercase text-slate-400">Workflow Pipeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl text-center">
              <span className="text-indigo-400 font-extrabold text-2xl">01</span>
              <h4 className="font-semibold text-sm mt-2 text-slate-200">Registration</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Create an account. Newly created users default to the 'User' role.</p>
            </div>
            <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl text-center">
              <span className="text-indigo-400 font-extrabold text-2xl">02</span>
              <h4 className="font-semibold text-sm mt-2 text-slate-200">Request</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Submit a Manager promotion request from your Home page dashboard.</p>
            </div>
            <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl text-center">
              <span className="text-indigo-400 font-extrabold text-2xl">03</span>
              <h4 className="font-semibold text-sm mt-2 text-slate-200">Approval</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">System Admin reviews requests and approves or rejects promotion.</p>
            </div>
            <div className="bg-slate-950/40 border border-slate-900 p-5 rounded-xl text-center">
              <span className="text-indigo-400 font-extrabold text-2xl">04</span>
              <h4 className="font-semibold text-sm mt-2 text-slate-200">Publishing</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Managers gain full write capabilities on the secure Posting page.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;