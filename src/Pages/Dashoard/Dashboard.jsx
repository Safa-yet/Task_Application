import { useState, useEffect, useCallback } from "react";


const API_URL = "https://server-sage-xi-57.vercel.app/api";
const Dashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All"); // All, Pending, Approved, Rejected
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`${API_URL}/role-requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setRequests(data);
      } else {
        console.error("Failed to fetch requests");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAction = async (id, actionStatus) => {
    setSuccess("");
    setError("");
    setUpdatingId(id);

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${API_URL}/role-requests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: actionStatus }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(`Request successfully ${actionStatus.toLowerCase()}!`);
        fetchRequests(); // Reload data
      } else {
        setError(data.message || "Failed to update request.");
      }
    } catch (err) {
      setError("Server error while updating request.");
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadge = (status) => {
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

  // Compute statistics
  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "Pending").length,
    approved: requests.filter((r) => r.status === "Approved").length,
    rejected: requests.filter((r) => r.status === "Rejected").length,
  };

  // Filter requests
  const filteredRequests = requests.filter((r) => {
    if (filter === "All") return true;
    return r.status === filter;
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-center md:text-left border-b border-slate-800 pb-6">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">
            System Admin Dashboard
          </h1>
          <p className="text-slate-400 mt-2">Manage role change requests submitted by users</p>
        </div>

        {/* Success/Error Alerts */}
        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 p-4 rounded-xl mb-6 text-sm flex gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{success}</span>
          </div>
        )}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-200 p-4 rounded-xl mb-6 text-sm flex gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-900 p-5 rounded-2xl shadow-md">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total Requests</span>
            <p className="text-3xl font-extrabold text-white mt-1">{stats.total}</p>
          </div>
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-900 p-5 rounded-2xl shadow-md">
            <span className="text-xs text-amber-500 uppercase tracking-wider font-semibold">Pending</span>
            <p className="text-3xl font-extrabold text-amber-400 mt-1">{stats.pending}</p>
          </div>
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-900 p-5 rounded-2xl shadow-md">
            <span className="text-xs text-emerald-500 uppercase tracking-wider font-semibold">Approved</span>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">{stats.approved}</p>
          </div>
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-900 p-5 rounded-2xl shadow-md">
            <span className="text-xs text-rose-500 uppercase tracking-wider font-semibold">Rejected</span>
            <p className="text-3xl font-extrabold text-rose-400 mt-1">{stats.rejected}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 bg-slate-900/40 p-1.5 rounded-xl border border-slate-900 max-w-md">
          {["All", "Pending", "Approved", "Rejected"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === status
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Requests Table/List */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/85 rounded-2xl shadow-xl overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-3">
              <span className="w-8 h-8 border-2 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></span>
              <span>Loading promotion requests...</span>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-700 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <p className="font-semibold text-slate-400">No requests in this category</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80">
              {filteredRequests.map((req) => (
                <div
                  key={req._id}
                  className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-slate-900/10 transition-colors"
                >
                  <div className="space-y-2 max-w-xl">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-white text-base">{req.user?.name || "Deleted User"}</span>
                      <span className="text-[10px] text-slate-500">{req.user?.email}</span>
                      <span className={`text-[9px] px-2 py-0.2 rounded-full font-bold border ${getStatusBadge(req.status)}`}>
                        {req.status}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm italic font-light bg-slate-950/40 border border-slate-900 p-3.5 rounded-xl leading-relaxed">
                      "{req.reason}"
                    </p>

                    <div className="text-[10px] text-slate-500 flex items-center gap-2">
                      <span>Submitted on: {new Date(req.createdAt).toLocaleString()}</span>
                      {req.user?.role !== "User" && (
                        <>
                          <span>•</span>
                          <span className="text-indigo-400 font-medium">Current Role: {req.user?.role}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions (Only for Pending) */}
                  {req.status === "Pending" ? (
                    <div className="flex gap-3 w-full md:w-auto">
                      <button
                        onClick={() => handleAction(req._id, "Approved")}
                        disabled={updatingId !== null}
                        className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-lg shadow-emerald-600/10 transition active:scale-95 disabled:opacity-50"
                      >
                        {updatingId === req._id ? "Processing..." : "Approve"}
                      </button>
                      <button
                        onClick={() => handleAction(req._id, "Rejected")}
                        disabled={updatingId !== null}
                        className="flex-1 md:flex-none bg-slate-800 hover:bg-rose-500/20 hover:text-rose-200 border border-slate-700 hover:border-rose-500/30 text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition active:scale-95 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500 font-medium italic">
                      Processed
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;