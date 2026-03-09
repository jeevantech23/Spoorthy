import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { SEO } from '../../components/SEO';

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = () => {
    fetch('/api/messages')
      .then(res => res.json())
      .then(data => {
        setMessages(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch messages:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      fetchMessages();
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <SEO title="Manage Messages | Admin Dashboard" description="Manage Messages" />
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <SEO title="Manage Messages | Admin Dashboard" description="Manage Messages" />
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-extrabold leading-6 text-green-800">Contact Messages</h1>
          <p className="mt-2 text-sm text-slate-700 font-medium">Messages received from the contact form.</p>
        </div>
      </div>

      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow-md ring-1 ring-black ring-opacity-5 rounded-3xl border-4 border-yellow-200">
              <table className="min-w-full divide-y divide-slate-300">
                <thead className="bg-yellow-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-extrabold text-green-800 sm:pl-6">Sender</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-extrabold text-green-800">Subject</th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-extrabold text-green-800">Date</th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {messages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-yellow-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                        <div className="font-bold text-slate-900">{msg.name}</div>
                        <div className="text-slate-500 font-medium">{msg.email}</div>
                      </td>
                      <td className="px-3 py-4 text-sm text-slate-500">
                        <div className="font-bold text-slate-900">{msg.subject}</div>
                        <div className="mt-1 max-w-xs truncate font-medium">{msg.message}</div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-500">
                        {format(new Date(msg.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {messages.length === 0 && (
                <div className="text-center py-12 text-slate-500 font-bold">
                  No messages found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
