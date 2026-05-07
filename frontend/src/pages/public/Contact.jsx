import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { MapPin, Phone, Mail, Send } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      toast.success('Message sent! We will get back to you shortly.')
      setForm({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg">Have questions? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card-dark border border-white/5 p-8 rounded-2xl">
              <h2 className="text-xl font-bold text-white mb-6">Get in Touch</h2>
              {[
                { icon: MapPin, label: 'Address', value: '42, MG Road, Bangalore - 560001, Karnataka' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                { icon: Mail, label: 'Email', value: 'support@pgmanagement.com' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-start gap-4 mb-5 last:mb-0">
                    <div className="w-10 h-10 bg-primary-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs mb-0.5">{item.label}</p>
                      <p className="text-white text-sm">{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="glass-card-dark border border-primary-500/20 p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-2">Office Hours</h3>
              <p className="text-gray-400 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-400 text-sm">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-gray-400 text-sm">Sunday: Closed</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card-dark border border-white/5 p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input required className="input-field" placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              <input type="email" required className="input-field" placeholder="Your Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              <input required className="input-field" placeholder="Subject" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              <textarea required rows={5} className="input-field resize-none" placeholder="Your message..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                <Send size={16} /> {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
