import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Trash2, Plus } from 'lucide-react';
import { SEO } from '../../components/SEO';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  createdAt: string;
}

export function AdminPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ title: '', excerpt: '', content: '', imageUrl: '' });

  const fetchPosts = () => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch posts:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      fetchPosts();
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setIsAdding(false);
      setFormData({ title: '', excerpt: '', content: '', imageUrl: '' });
      fetchPosts();
    } catch (err) {
      console.error('Failed to create post:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <SEO title="Manage Posts | Admin Dashboard" description="Manage Posts" />
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <SEO title="Manage Posts | Admin Dashboard" description="Manage Posts" />
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-extrabold leading-6 text-green-800">Blog Posts</h1>
          <p className="mt-2 text-sm text-slate-700 font-medium">A list of all blog posts on the website.</p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsAdding(!isAdding)}
            className="block rounded-full bg-green-500 px-4 py-2 text-center text-sm font-extrabold text-white shadow-md hover:bg-green-600 hover:-translate-y-1 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
          >
            {isAdding ? 'Cancel' : 'Add Post'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="mt-8 bg-white p-6 rounded-3xl shadow-md border-4 border-yellow-200">
          <h2 className="text-xl font-extrabold text-green-800 mb-4">Create New Post</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-green-800">Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-green-800">Excerpt</label>
              <input
                type="text"
                required
                value={formData.excerpt}
                onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-green-800">Image URL</label>
              <input
                type="text"
                value={formData.imageUrl}
                onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
                placeholder="https://picsum.photos/seed/..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-green-800">Content</label>
              <textarea
                required
                rows={4}
                value={formData.content}
                onChange={e => setFormData({ ...formData, content: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex justify-center rounded-full border border-transparent bg-green-500 py-2 px-4 text-sm font-extrabold text-white shadow-md hover:bg-green-600 hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Save Post
            </button>
          </form>
        </div>
      )}

      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow-md ring-1 ring-black ring-opacity-5 rounded-3xl border-4 border-yellow-200">
              <table className="min-w-full divide-y divide-slate-300">
                <thead className="bg-yellow-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-extrabold text-green-800 sm:pl-6">Title</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-extrabold text-green-800">Date</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-yellow-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-bold text-slate-900 sm:pl-6">
                        {post.title}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-500">
                        {format(new Date(post.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
