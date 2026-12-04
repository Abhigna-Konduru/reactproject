import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore.js';
import { Link as LinkIcon, User, LogOut } from 'lucide-react';

export function Navbar() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
  <div className="bg-[#4A2433] p-2 rounded-lg group-hover:bg-[#8B304F] transition">
    <LinkIcon className="h-5 w-5 text-white" />
  </div>
  <span className="font-bold text-xl text-[#4A2433] tracking-tight">
    Shortify
  </span>
</Link>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-[#765562] hover:text-[#A94365] hover:bg-[#FFF1F4] px-3 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-2 text-sm text-[#765562] font-medium">
                  <User className="h-4 w-4" />
                  <span>{user?.name || user?.email}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-[#A94365] hover:bg-[#FFF1F4] px-3 py-2 rounded-lg text-sm font-semibold transition"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[#765562] hover:text-[#A94365] hover:bg-[#FFF1F4] px-3 py-2 rounded-lg text-sm font-semibold transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#4A2433] text-white hover:bg-[#8B304F] px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
