import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SEO } from '../components/SEO';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Failed to submit message:', err);
      setStatus('error');
    }
  };

  return (
    <div className="bg-yellow-50 py-24 sm:py-32 min-h-screen">
      <SEO 
        title="Contact Us | Spoorthy Preschool"
        description="Get in touch with Spoorthy Preschool. We'd love to hear from you. Whether you want to enroll your child, visit us, or just say hello."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-5xl">Say Hello!</h1>
          <p className="mt-4 text-xl leading-8 text-green-700 font-medium">
            We'd love to hear from you. Whether you want to enroll your child, visit us, or just say hello, drop us a message.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <div className="bg-white p-8 rounded-[2rem] sm:p-12 shadow-xl border-4 border-yellow-200">
            <h2 className="text-2xl font-extrabold tracking-tight text-green-800 mb-8">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex gap-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-green-800 shadow-inner">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-7 text-green-800">Our Address</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600 font-medium">
                    Sri Raghavendra Nilaya, Aarya Marg<br />
                    Malemar, Derebail, Konchady<br />
                    Mangaluru, Karnataka 575006
                  </p>
                </div>
              </div>
              <div className="flex gap-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-green-800 shadow-inner">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-7 text-green-800">Phone</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600 font-medium">
                    0824 245 7975<br />
                    Mon-Fri 9am to 6pm
                  </p>
                </div>
              </div>
              <div className="flex gap-x-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-green-800 shadow-inner">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold leading-7 text-green-800">Email</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600 font-medium">
                    hello@spoorthypreschool.org<br />
                    admissions@spoorthypreschool.org
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="px-4 sm:px-6 lg:px-8 py-8 lg:py-0">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold leading-6 text-green-800">
                  Full Name
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-2 ring-inset ring-yellow-200 placeholder:text-slate-400 focus:ring-4 focus:ring-inset focus:ring-green-500 sm:text-sm sm:leading-6 font-medium"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold leading-6 text-green-800">
                  Email Address
                </label>
                <div className="mt-2">
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-2 ring-inset ring-yellow-200 placeholder:text-slate-400 focus:ring-4 focus:ring-inset focus:ring-green-500 sm:text-sm sm:leading-6 font-medium"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-bold leading-6 text-green-800">
                  Subject
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-2 ring-inset ring-yellow-200 placeholder:text-slate-400 focus:ring-4 focus:ring-inset focus:ring-green-500 sm:text-sm sm:leading-6 font-medium"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold leading-6 text-green-800">
                  Message
                </label>
                <div className="mt-2">
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="block w-full rounded-xl border-0 py-3 px-4 text-slate-900 shadow-sm ring-2 ring-inset ring-yellow-200 placeholder:text-slate-400 focus:ring-4 focus:ring-inset focus:ring-green-500 sm:text-sm sm:leading-6 font-medium"
                  />
                </div>
              </div>
            </div>
            <div className="mt-8">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="block w-full rounded-full bg-green-500 px-3.5 py-4 text-center text-lg font-extrabold text-white shadow-lg hover:bg-green-600 hover:-translate-y-1 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
            {status === 'success' && (
              <p className="mt-4 text-base font-bold text-green-600 text-center">Message sent successfully! We will get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-base font-bold text-red-600 text-center">Failed to send message. Please try again later.</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
