import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { analyticsApi } from '../services/endpoints.js';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { ArrowLeft, Calendar, MousePointer, Globe, Monitor, Compass, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const COLORS = ['#4A2433', '#C45B7C', '#8B304F', '#D47796', '#A94365', '#E8A6B9'];
const PERIODS = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: '90 Days' },
  { value: 'all', label: 'All Time' },
];

export function Analytics() {
  const [searchParams] = useSearchParams();
  const linkId = searchParams.get('linkId');
  const [period, setPeriod] = useState('30d');

  const { data: overview } = useQuery({
    queryKey: ['analytics', 'overview', period, linkId],
    queryFn: () => analyticsApi.getOverview({ period, linkId }).then((res) => res.data.data),
  });

  const { data: clicks } = useQuery({
    queryKey: ['analytics', 'clicks', period, linkId],
    queryFn: () => analyticsApi.getClicks({ period, linkId }).then((res) => res.data.data),
  });

  const { data: devices } = useQuery({
    queryKey: ['analytics', 'devices', period, linkId],
    queryFn: () => analyticsApi.getDevices({ period, linkId }).then((res) => res.data.data),
  });

  const { data: browsers } = useQuery({
    queryKey: ['analytics', 'browsers', period, linkId],
    queryFn: () => analyticsApi.getBrowsers({ period, linkId }).then((res) => res.data.data),
  });

  const { data: geography } = useQuery({
    queryKey: ['analytics', 'geography', period, linkId],
    queryFn: () => analyticsApi.getGeography({ period, linkId }).then((res) => res.data.data),
  });

  const { data: referrers } = useQuery({
    queryKey: ['analytics', 'referrers', period, linkId],
    queryFn: () => analyticsApi.getReferrers({ period, linkId }).then((res) => res.data.data),
  });

  const overviewData = overview || {};

  return (
    <div className="min-h-screen bg-[#FFF1F4] max-w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-[#765562] hover:text-[#4A2433]"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#4A2433]">
            {linkId ? 'Link Analytics' : 'Analytics Overview'}
          </h1>
          <p className="text-[#765562] mt-1">
            Track your link performance and audience insights
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white rounded-lg shadow px-3 py-2">
          <Calendar className="h-5 w-5 text-[#8B6877]" />
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border-none focus:ring-0 text-sm"
          >
            {PERIODS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#F3DDE5] rounded-lg flex items-center justify-center">
              <MousePointer className="h-5 w-5 text-[#8B304F]" />
            </div>
            <div>
              <p className="text-sm text-[#765562]">Total Clicks</p>
              <p className="text-2xl font-bold text-[#4A2433]">{overviewData.totalClicks || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#F3DDE5] rounded-lg flex items-center justify-center">
              <Compass className="h-5 w-5 text-[#C45B7C]" />
            </div>
            <div>
              <p className="text-sm text-[#765562]">Unique Clicks</p>
              <p className="text-2xl font-bold text-[#4A2433]">{overviewData.uniqueClicks || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#F3DDE5] rounded-lg flex items-center justify-center">
              <LinkIcon className="h-5 w-5 text-[#4A2433]" />
            </div>
            <div>
              <p className="text-sm text-[#765562]">Active Links</p>
              <p className="text-2xl font-bold text-[#4A2433]">{overviewData.activeLinks || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#F3DDE5] rounded-lg flex items-center justify-center">
              <Globe className="h-5 w-5 text-[#A94365]" />
            </div>
            <div>
              <p className="text-sm text-[#765562]">Total Links</p>
              <p className="text-2xl font-bold text-[#4A2433]">{overviewData.totalLinks || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-[#4A2433] mb-4">Clicks Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={clicks || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(val) => new Date(val).toLocaleDateString()} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#8B304F" name="Total" strokeWidth={2} />
                <Line type="monotone" dataKey="uniqueCount" stroke="#C45B7C" name="Unique" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-[#4A2433] mb-4">Devices</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={devices || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="device"
                >
                  {(devices || []).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-[#4A2433] mb-4">Browsers</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={browsers || []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="browser" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="#8B304F" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-[#4A2433] mb-4">Geography</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={geography || []} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="country" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#C45B7C" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-[#4A2433] mb-4">Top Referrers</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E8CDD6]">
            <thead className="bg-[#FFF7F9]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#8B6877] uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-[#8B6877] uppercase tracking-wider">
                  Clicks
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-[#E8CDD6]">
              {(referrers || []).map((ref, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#4A2433]">
                    {ref.referer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#8B6877] text-right">
                    {ref.count}
                  </td>
                </tr>
              ))}
              {(referrers || []).length === 0 && (
                <tr>
                  <td colSpan="2" className="px-6 py-4 text-center text-[#8B6877]">
                    No referrer data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
