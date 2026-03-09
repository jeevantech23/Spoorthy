import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { SEO } from '../../components/SEO';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', icon: 'BookOpen' });

  const fetchServices = () => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch services:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      await fetch(`/api/services/${id}`, { method: 'DELETE' });
      fetchServices();
    } catch (err) {
      console.error('Failed to delete service:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setIsAdding(false);
      setFormData({ title: '', description: '', icon: 'BookOpen' });
      fetchServices();
    } catch (err) {
      console.error('Failed to create service:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <SEO title="Manage Programs | Admin Dashboard" description="Manage Programs" />
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <SEO title="Manage Programs | Admin Dashboard" description="Manage Programs" />
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-extrabold leading-6 text-green-800">Programs</h1>
          <p className="mt-2 text-sm text-slate-700 font-medium">Manage the programs and initiatives displayed on the website.</p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsAdding(!isAdding)}
            className="block rounded-full bg-green-500 px-4 py-2 text-center text-sm font-extrabold text-white shadow-md hover:bg-green-600 hover:-translate-y-1 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
          >
            {isAdding ? 'Cancel' : 'Add Program'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="mt-8 bg-white p-6 rounded-3xl shadow-md border-4 border-yellow-200">
          <h2 className="text-xl font-extrabold text-green-800 mb-4">Create New Program</h2>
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
              <label className="block text-sm font-bold text-green-800">Icon Name (Lucide)</label>
              <select
                value={formData.icon}
                onChange={e => setFormData({ ...formData, icon: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
              >
                <option value="BookOpen">BookOpen</option>
                <option value="HeartPulse">HeartPulse</option>
                <option value="Users">Users</option>
                <option value="Leaf">Leaf</option>
                <option value="Baby">Baby</option>
                <option value="GraduationCap">GraduationCap</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-green-800">Description</label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm p-2 border-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex justify-center rounded-full border border-transparent bg-green-500 py-2 px-4 text-sm font-extrabold text-white shadow-md hover:bg-green-600 hover:-translate-y-1 transition-transform focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Save Program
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
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-extrabold text-green-800">Description</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {services.map((service) => (
                    <tr key={service.id} className="hover:bg-yellow-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-bold text-slate-900 sm:pl-6">
                        {service.title}
                      </td>
                      <td className="px-3 py-4 text-sm font-medium text-slate-500 max-w-xs truncate">
                        {service.description}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleDelete(service.id)}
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
