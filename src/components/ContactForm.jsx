import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!serviceID || !templateID || !publicKey) {
      setStatus('Please configure EmailJS environment variables.');
      return;
    }
    setSending(true);
    setStatus('Sending message...');
    try {
      await emailjs.send(serviceID, templateID, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      }, publicKey);
      setStatus('Message sent successfully. Thank you!');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('Unable to send message. Please try again later.');
      console.error(error);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-6 p-8 md:p-10">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Send a message</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Contact Me</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm text-slate-300">Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="text-sm text-slate-300">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-accent"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm text-slate-300">Message</span>
        <textarea
          name="message"
          rows="6"
          value={form.message}
          onChange={handleChange}
          required
          className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-4 text-slate-100 outline-none transition focus:border-accent"
        />
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">{status}</p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 rounded-3xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FaPaperPlane /> {sending ? 'Sending...' : 'Send Message'}
        </button>
      </div>
    </form>
  );
}
