import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { registerSchema } from '../validation/authSchemas.js';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setFormError('');

    const parsed = registerSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      const nextErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setIsLoading(true);

    try {
      await register(parsed.data.name, parsed.data.email, parsed.data.password);
      navigate('/dashboard');
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (Array.isArray(apiErrors) && apiErrors.length > 0) {
        const nextErrors = {};
        for (const item of apiErrors) {
          if (item?.field && !nextErrors[item.field]) {
            nextErrors[item.field] = item.message;
          }
        }
        setErrors(nextErrors);
      }

      setFormError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF1F4] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-[#F0DCE2]">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#4A2433]">Create Account</h1>
          <p className="text-[#765562] mt-2">Get started with URL Shortener</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A2433] mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-[#B99EAA]" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E8CDD6] rounded-lg focus:ring-2 focus:ring-[#C45B7C] focus:border-[#C45B7C] outline-none transition"
                placeholder="John Doe"
              />
            </div>
            {errors.name && <p className="mt-2 text-red-600 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A2433] mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-[#B99EAA]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E8CDD6] rounded-lg focus:ring-2 focus:ring-[#C45B7C] focus:border-[#C45B7C] outline-none transition"
                placeholder="you@example.com"
                required
              />
            </div>
            {errors.email && <p className="mt-2 text-red-600 text-sm">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A2433] mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-[#B99EAA]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E8CDD6] rounded-lg focus:ring-2 focus:ring-[#C45B7C] focus:border-[#C45B7C] outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>
            {errors.password && <p className="mt-2 text-red-600 text-sm">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A2433] mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-[#B99EAA]" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#E8CDD6] rounded-lg focus:ring-2 focus:ring-[#C45B7C] focus:border-[#C45B7C] outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>
            {errors.confirmPassword && <p className="mt-2 text-red-600 text-sm">{errors.confirmPassword}</p>}
          </div>

          {formError && (
            <p className="text-red-600 text-sm">{formError}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#4A2433] text-white font-semibold rounded-lg hover:bg-[#8B304F] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? 'Creating account...' : (
              <>
                Create Account
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#765562]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#A94365] hover:text-[#4A2433] font-semibold transition">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
