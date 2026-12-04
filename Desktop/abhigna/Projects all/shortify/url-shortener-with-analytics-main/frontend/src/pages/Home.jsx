import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
import { linksApi } from '../services/endpoints.js';
import { Link2, Copy, Check, Zap, BarChart3, Globe } from 'lucide-react';

export function Home() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let response;
      if (isAuthenticated) {
        response = await linksApi.create({ url });
      } else {
        response = await linksApi.createGuest({ url });
      }
      setResult(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create short link');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (result?.shortUrl) {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF1F4] via-[#FFF7F9] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#4A2433] mb-4">
            Shorten Your Links
          </h1>
          <p className="text-xl text-[#765562] max-w-2xl mx-auto leading-relaxed">
            Create short, shareable links in seconds. Track clicks and analyze your audience with our powerful analytics dashboard.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          {!result ? (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 border border-[#F0DCE2]">
              <div className="flex gap-4">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter your long URL (https://...)"
                  className="flex-1 px-4 py-3 border border-[#E8CDD6] rounded-lg focus:ring-2 focus:ring-[#C45B7C] focus:border-[#C45B7C] outline-none transition"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-[#4A2433] text-white font-semibold rounded-lg hover:bg-[#8B304F] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Creating...' : 'Shorten'}
                </button>
              </div>
              {error && (
                <p className="mt-3 text-red-600 text-sm">{error}</p>
              )}
            </form>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-[#F0DCE2]">
              <div className="flex items-center gap-4 mb-4">
                <input
                  type="text"
                  value={result.shortUrl}
                  readOnly
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg"
                />
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-3 bg-[#C45B7C] text-white font-semibold rounded-lg hover:bg-[#A94365] transition flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-5 w-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-5 w-5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <button
                onClick={() => {
                  setResult(null);
                  setUrl('');
                }}
                className="text-[#8B304F] hover:text-blue-700 font-medium"
              >
                Create another link
              </button>
            </div>
          )}

          {!isAuthenticated && result && (
            <div className="mt-6 bg-[#F9E7ED] border border-[#E8CDD6] rounded-xl p-4">
              <p className="text-blue-800 text-center">
                <span className="font-semibold">Want to see analytics?</span>{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="underline hover:text-blue-900"
                >
                  Create an account
                </button>{' '}
                to track clicks and view detailed statistics.
              </p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-7 text-center border border-[#F0DCE2] hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <div className="w-12 h-12 bg-[#F3DDE5] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-[#8B304F]" />
            </div>
            <h3 className="text-lg font-semibold text-[#4A2433] mb-2">Fast & Simple</h3>
            <p className="text-[#765562]">Create short links in seconds. No registration required for basic usage.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-7 text-center border border-[#F0DCE2] hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <div className="w-12 h-12 bg-[#F3DDE5] rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-6 w-6 text-[#C45B7C]" />
            </div>
            <h3 className="text-lg font-semibold text-[#4A2433] mb-2">Detailed Analytics</h3>
            <p className="text-[#765562]">Track clicks, devices, locations, and referrers with our analytics dashboard.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-7 text-center border border-[#F0DCE2] hover:shadow-xl hover:-translate-y-1 transition duration-300">
            <div className="w-12 h-12 bg-[#F3DDE5] rounded-lg flex items-center justify-center mx-auto mb-4">
              <Globe className="h-6 w-6 text-[#A94365]" />
            </div>
            <h3 className="text-lg font-semibold text-[#4A2433] mb-2">Global Reach</h3>
            <p className="text-[#765562]">Your links work everywhere. Track visitors from around the world.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
