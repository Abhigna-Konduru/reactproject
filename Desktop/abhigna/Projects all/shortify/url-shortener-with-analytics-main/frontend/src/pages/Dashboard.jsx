console.log("UPDATED DASHBOARD IS RUNNING");
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { linksApi, analyticsApi } from '../services/endpoints.js';
import { useAuthStore } from '../store/authStore.js';
import {
  Plus,
  ExternalLink,
  Copy,
  Check,
  Trash2,
  BarChart3,
  Link as LinkIcon,
  MousePointer,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  X,
  Globe,
} from 'lucide-react';

const palette = {
  burgundy: '#4A2433',
  primary: '#C45B7C',
  deep: '#8B304F',
  pink: '#D47796',
  rose: '#A94365',
  background: '#FFF1F4',
};

function StatCard({ title, value, subtitle, icon: Icon, accent, loading }) {
  return (
    <div className="rounded-2xl border border-[#F0DCE2] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#765562]">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#4A2433]">
            {loading ? '...' : (value ?? 0).toLocaleString()}
          </p>
          <p className="mt-2 text-xs text-[#A58A94]">{subtitle}</p>
        </div>
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${accent}18`, color: accent }}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const queryClient = useQueryClient();
  const userId = useAuthStore((state) => state.user?.id);

  const { data: linksData, isLoading: linksLoading } = useQuery({
    queryKey: ['links', userId],
    queryFn: () => linksApi.getAll().then((res) => res.data.data),
    enabled: !!userId,
  });

  const { data: overviewData, isLoading: overviewLoading } = useQuery({
    queryKey: ['overview', userId],
    queryFn: () =>
      analyticsApi.getOverview({ period: '30d' }).then((res) => res.data.data),
    enabled: !!userId,
  });

  const createMutation = useMutation({
    mutationFn: linksApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links', userId] });
      queryClient.invalidateQueries({ queryKey: ['overview', userId] });
      setIsCreateModalOpen(false);
      setNewUrl('');
      setNewTitle('');
    },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, data }) => linksApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links', userId] });
      queryClient.invalidateQueries({ queryKey: ['overview', userId] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: linksApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links', userId] });
      queryClient.invalidateQueries({ queryKey: ['overview', userId] });
    },
  });

  const copyToClipboard = async (url, id) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      alert('Could not copy the link. Please copy it manually.');
    }
  };

  const handleCreate = (e) => {
    e.preventDefault();
    createMutation.mutate({
      url: newUrl,
      title: newTitle || undefined,
    });
  };

  const handleToggle = (link) => {
    toggleMutation.mutate({
      id: link.id,
      data: { isActive: !link.isActive },
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this link?')) {
      deleteMutation.mutate(id);
    }
  };

  const overview = overviewData || {};
  const links = linksData?.links || [];

  const topLinks = [...links]
    .sort((a, b) => (b.clicksCount || 0) - (a.clicksCount || 0))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[##FFF1F4]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C45B7C]">
              <Sparkles size={16} />
              YOUR WORKSPACE
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#4A2433]">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#765562]">
              Your links, your audience, all in one place.
            </p>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#4A2433] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C45B7C]"
          >
            <Plus size={19} />
            Create new link
          </button>
        </div>

        {/* Welcome banner */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#4A2433] p-7 text-white shadow-sm sm:p-9">
          <div className="relative z-10 max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-[#e4d8f1]">
              <Sparkles size={14} />
              SHORTIFY INSIGHTS
            </div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Make every link count.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
              Create short links, keep everything organised, and understand
              how people interact with your content.
            </p>
            <Link
              to="/dashboard/analytics"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#D47796] px-4 py-2.5 text-sm font-semibold text-[#4A2433] transition hover:bg-[#e5a766]"
            >
              Explore analytics
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-28 h-64 w-64 rounded-full bg-[#C45B7C]/40 blur-2xl" />
          <div className="pointer-events-none absolute right-12 top-10 hidden h-20 w-20 rotate-12 rounded-2xl border border-white/10 sm:block" />
        </div>

        {/* Statistics */}
        <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Links"
            value={overview.totalLinks}
            subtitle="Links created"
            icon={LinkIcon}
            accent={palette.primary}
            loading={overviewLoading}
          />
          <StatCard
            title="Active Links"
            value={overview.activeLinks}
            subtitle="Currently active"
            icon={ToggleRight}
            accent={palette.deep}
            loading={overviewLoading}
          />
          <StatCard
            title="Total Clicks"
            value={overview.totalClicks}
            subtitle="Clicks in the last 30 days"
            icon={MousePointer}
            accent={palette.pink}
            loading={overviewLoading}
          />
          <StatCard
            title="Unique Clicks"
            value={overview.uniqueClicks}
            subtitle="Unique visitors in the last 30 days"
            icon={TrendingUp}
            accent={palette.rose}
            loading={overviewLoading}
          />
        </div>

        {/* Links section */}
        <section className="mb-9">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#4A2433]">
                Your links
              </h2>
              <p className="mt-1 text-sm text-[#8B6877]">
                Manage and track all your shortened URLs.
              </p>
            </div>
            <span className="w-fit rounded-full bg-[#C45B7C]/10 px-3 py-1.5 text-xs font-semibold text-[#C45B7C]">
              {links.length} {links.length === 1 ? 'link' : 'links'}
            </span>
          </div>

          {linksLoading ? (
            <div className="flex justify-center rounded-2xl border border-[#F0DCE2] bg-white py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F0DCE2] border-t-[#C45B7C]" />
            </div>
          ) : links.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E8CDD6] bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C45B7C]/10 text-[#C45B7C]">
                <LinkIcon size={30} />
              </div>
              <h3 className="text-lg font-bold text-[#4A2433]">
                No links yet
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-[#8B6877]">
                Your workspace is ready. Create your first short link and
                start tracking its performance.
              </p>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#4A2433] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C45B7C]"
              >
                <Plus size={18} />
                Create your first link
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#F0DCE2] bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-[#F3E5E9]">
                  <thead className="bg-[#FFF7F9]">
                    <tr>
                      {['Link details', 'Short URL', 'Clicks', 'Status', 'Actions'].map((heading) => (
                        <th
                          key={heading}
                          className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#8B6877]"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F6E9ED]">
                    {links.map((link) => {
                      const shortUrl = link.shortUrl || `${window.location.origin}/${link.shortCode}`;

                      return (
                        <tr key={link.id} className="transition hover:bg-[#FFF7F9]">
                          <td className="px-5 py-5">
                            <div className="font-semibold text-[#4A2433]">
                              {link.title || 'Untitled link'}
                            </div>
                            <div className="mt-1 max-w-xs truncate text-xs text-[#A58A94]">
                              {link.originalUrl}
                            </div>
                          </td>

                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">
                              <span className="max-w-[180px] truncate text-sm font-medium text-[#C45B7C]">
                                {link.shortUrl || `/${link.shortCode}`}
                              </span>
                              <button
                                title="Copy short link"
                                onClick={() => copyToClipboard(shortUrl, link.id)}
                                className="rounded-lg p-1.5 text-[#8B6877] transition hover:bg-[#C45B7C]/10 hover:text-[#C45B7C]"
                              >
                                {copiedId === link.id ? (
                                  <Check size={16} className="text-[#C45B7C]" />
                                ) : (
                                  <Copy size={16} />
                                )}
                              </button>
                              <a
                                href={shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Open short link"
                                className="rounded-lg p-1.5 text-[#8B6877] transition hover:bg-[#C45B7C]/10 hover:text-[#C45B7C]"
                              >
                                <ExternalLink size={16} />
                              </a>
                            </div>
                          </td>

                          <td className="px-5 py-5">
                            <span className="font-semibold text-[#4A2433]">
                              {(link.clicksCount || 0).toLocaleString()}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            <button
                              onClick={() => handleToggle(link)}
                              disabled={toggleMutation.isPending}
                              title="Toggle link status"
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50 ${
                                link.isActive
                                  ? 'bg-[#C45B7C]/10 text-[#C45B7C]'
                                  : 'bg-[#A94365]/10 text-[#A94365]'
                              }`}
                            >
                              {link.isActive ? (
                                <ToggleRight size={16} />
                              ) : (
                                <ToggleLeft size={16} />
                              )}
                              {link.isActive ? 'Active' : 'Inactive'}
                            </button>
                          </td>

                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">
                              <Link
                                to={`/dashboard/analytics?linkId=${link.id}`}
                                title="View analytics"
                                className="rounded-lg p-2 text-[#8B304F] transition hover:bg-[#8B304F]/10"
                              >
                                <BarChart3 size={18} />
                              </Link>
                              <button
                                onClick={() => handleDelete(link.id)}
                                disabled={deleteMutation.isPending}
                                title="Delete link"
                                className="rounded-lg p-2 text-[#A94365] transition hover:bg-[#A94365]/10 disabled:opacity-50"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Top performing links */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#4A2433]">
              Top performing links
            </h2>
            <p className="mt-1 text-sm text-[#8B6877]">
              Your links ranked by recorded clicks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {topLinks.length > 0 ? (
              topLinks.map((link, index) => {
                const accents = [palette.primary, palette.deep, palette.pink];

                return (
                  <div
                    key={link.id}
                    className="rounded-2xl border border-[#F0DCE2] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold"
                        style={{
                          backgroundColor: `${accents[index]}18`,
                          color: accents[index],
                        }}
                      >
                        0{index + 1}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-[#C45B7C]">
                        <TrendingUp size={14} />
                        {link.clicksCount || 0} clicks
                      </span>
                    </div>
                    <h3 className="mt-4 truncate font-semibold text-[#4A2433]">
                      {link.title || 'Untitled link'}
                    </h3>
                    <p className="mt-1 truncate text-xs text-[#A58A94]">
                      {link.originalUrl}
                    </p>
                    <Link
                      to={`/dashboard/analytics?linkId=${link.id}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#8B304F] hover:text-[#4A2433]"
                    >
                      View performance
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-[#F0DCE2] bg-white p-7 text-center text-sm text-[#8B6877]">
                Your top-performing links will appear here once you create links.
              </div>
            )}
          </div>
        </section>

        {/* Analytics shortcut */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F0DCE2] bg-white p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B304F]/10 text-[#8B304F]">
              <Globe size={23} />
            </div>
            <div>
              <h3 className="font-bold text-[#4A2433]">
                Understand your audience
              </h3>
              <p className="mt-1 text-sm text-[#8B6877]">
                Explore clicks, devices, browsers and traffic sources.
              </p>
            </div>
          </div>
          <Link
            to="/dashboard/analytics"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#4A2433] px-4 py-2.5 text-sm font-semibold text-[#4A2433] transition hover:bg-[#4A2433] hover:text-white"
          >
            View analytics
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </main>

      {/* Create link modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2433]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#FFF1F4] p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#C45B7C]">
                  SHORTIFY
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#4A2433]">
                  Create a link
                </h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="rounded-xl p-2 text-[#765562] transition hover:bg-white"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A2433]">
                  Destination URL *
                </label>
                <input
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full rounded-xl border border-[#E8CDD6] bg-white px-4 py-3 text-sm text-[#4A2433] outline-none transition placeholder:text-[#B99EAA] focus:border-[#C45B7C] focus:ring-2 focus:ring-[#C45B7C]/15"
                  placeholder="https://example.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A2433]">
                  Link title <span className="font-normal text-[#A58A94]">(optional)</span>
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#E8CDD6] bg-white px-4 py-3 text-sm text-[#4A2433] outline-none transition placeholder:text-[#B99EAA] focus:border-[#C45B7C] focus:ring-2 focus:ring-[#C45B7C]/15"
                  placeholder="My website"
                />
              </div>

              {createMutation.isError && (
                <p className="text-sm text-[#A94365]">
                  Could not create the link. Please check the URL and try again.
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 rounded-xl border border-[#E8CDD6] bg-white px-4 py-3 text-sm font-semibold text-[#4A2433] transition hover:bg-[#FFF7F9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="flex-1 rounded-xl bg-[#4A2433] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#C45B7C] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {createMutation.isPending ? 'Creating...' : 'Create link'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
