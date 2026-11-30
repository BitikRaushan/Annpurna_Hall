import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, AlertCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import SEOHead from "../../components/SEOHead";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      navigate("/admin");
    } catch (err) {
      setError(
        err?.response?.data?.detail || "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-ivory flex items-center justify-center px-4 py-12">
      <SEOHead title="Admin Login" description="Annapurna Hall Admin Portal" path="/admin/login" />

      <div className="max-w-md w-full bg-white rounded-2xl p-8 gold-border-frame">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-burgundy">
            Admin Portal Login
          </h1>
          <p className="text-xs text-brown-muted mt-1">
            Annapurna Hall Management Dashboard
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-burgundy mb-1">
              Username
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-burgundy mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
