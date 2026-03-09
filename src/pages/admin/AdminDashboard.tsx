import { useEffect, useState } from 'react';
import { FileText, Briefcase, MessageSquare } from 'lucide-react';
import { SEO } from '../../components/SEO';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    posts: 0,
    services: 0,
    messages: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/posts').then(res => res.json()),
      fetch('/api/services').then(res => res.json()),
      fetch('/api/messages').then(res => res.json()),
    ]).then(([posts, services, messages]) => {
      setStats({
        posts: posts.length,
        services: services.length,
        messages: messages.length,
      });
      setLoading(false);
    }).catch(err => {
      console.error('Failed to fetch stats:', err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <SEO title="Admin Dashboard | Spoorthy Preschool" description="Admin Dashboard" />
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <SEO title="Admin Dashboard | Spoorthy Preschool" description="Admin Dashboard" />
      <h1 className="text-3xl font-extrabold text-green-800">Dashboard Overview</h1>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="overflow-hidden rounded-3xl bg-white px-4 py-5 shadow-md border-4 border-yellow-200 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 rounded-full bg-yellow-300 p-3 shadow-inner">
              <FileText className="h-6 w-6 text-green-800" aria-hidden="true" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="truncate text-sm font-bold text-slate-500">Total Blog Posts</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-green-800">{stats.posts}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white px-4 py-5 shadow-md border-4 border-yellow-200 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 rounded-full bg-yellow-300 p-3 shadow-inner">
              <Briefcase className="h-6 w-6 text-green-800" aria-hidden="true" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="truncate text-sm font-bold text-slate-500">Programs</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-green-800">{stats.services}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white px-4 py-5 shadow-md border-4 border-yellow-200 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 rounded-full bg-yellow-300 p-3 shadow-inner">
              <MessageSquare className="h-6 w-6 text-green-800" aria-hidden="true" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="truncate text-sm font-bold text-slate-500">Unread Messages</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-green-800">{stats.messages}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
