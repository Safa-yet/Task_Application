import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../Component/auth/hooks/useAuth";
const API_URL = "https://server-sage-xi-57.vercel.app/api";
const Posting = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`${API_URL}/posts`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      } else {
        console.error("Failed to fetch posts");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Please fill out both the title and content fields.");
      return;
    }

    setError("");
    setSuccess("");
    setSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Article posted successfully!");
        setTitle("");
        setContent("");
        fetchPosts(); // Reload feed
      } else {
        setError(data.message || "Failed to create post.");
      }
    } catch (err) {
      setError("Server error. Please try again.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case "Admin":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "Manager":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
      default:
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-8">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              Posting Dashboard
            </h1>
            <p className="text-slate-400 mt-2">Manage and publish articles to the database feed</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs text-slate-500 font-medium">Publishing as:</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${getRoleBadge(user?.role)}`}>
              {user?.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Post Creation Form */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl shadow-xl lg:col-span-1">
            <h2 className="text-lg font-bold mb-4 bg-gradient-to-r from-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              Create New Article
            </h2>

            {error && <p className="text-rose-400 text-sm font-medium mb-3">{error}</p>}
            {success && <p className="text-emerald-400 text-sm font-medium mb-3">{success}</p>}

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-xl px-4 py-2.5 text-white outline-none transition"
                  placeholder="Article Title..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Content
                </label>
                <textarea
                  rows="5"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25 rounded-xl p-4 text-white outline-none transition"
                  placeholder="Type your article content here..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-2.5 rounded-xl shadow-lg active:scale-95 transition cursor-pointer disabled:opacity-50"
              >
                {submitting ? "Publishing..." : "Publish Article"}
              </button>
            </form>
          </div>

          {/* Post Feed */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent mb-4">
              Published Feed ({posts.length})
            </h2>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-3">
                <span className="w-8 h-8 border-2 border-slate-700 border-t-indigo-500 rounded-full animate-spin"></span>
                <span>Loading article feed...</span>
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-slate-950/40 border border-slate-900/60 p-12 rounded-2xl text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <p className="text-slate-400 font-medium">No posts published yet</p>
                <p className="text-xs text-slate-600 mt-1">Be the first to publish an article in the server database.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => (
                  <div
                    key={post._id}
                    className="bg-slate-900/20 backdrop-blur-md border border-slate-900 hover:border-slate-800/80 p-6 rounded-2xl shadow-md transition-all duration-300"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h3 className="text-xl font-bold text-white tracking-tight">{post.title}</h3>
                      <span className="text-[10px] text-slate-500 font-semibold whitespace-nowrap">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap mb-4">
                      {post.content}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-800/60">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-slate-300 uppercase">
                          {post.author?.name ? post.author.name.charAt(0) : "?"}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-200">{post.author?.name || "Deleted User"}</span>
                          <span className="text-[9px] text-slate-500">{post.author?.email}</span>
                        </div>
                      </div>

                      {post.author?.role && (
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${getRoleBadge(post.author.role)}`}>
                          {post.author.role}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Posting;