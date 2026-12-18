import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Milk Subscription Query',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useNotification();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
    showToast('Message Sent', 'success', 'Our Hyderabad customer care team will respond shortly.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold text-forest-700 tracking-wider uppercase">
          Connect with Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950">
          We Are Here to Help
        </h1>
        <p className="text-sm text-charcoal-600 leading-relaxed">
          Have a question about your daily milk subscription, delivery pin codes, weekend farm tours, or bulk catering supply? Reach out to our Hyderabad support team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4 text-xs">
            <h3 className="font-serif font-bold text-base text-forest-950 pb-2 border-b border-cream-200">
              Direct Contact Details
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-charcoal-900">Farm Pasture Cluster</h4>
                  <p className="text-charcoal-600 mt-0.5">
                    Sy. No. 42/B, Chevella Mandal, Rangareddy District, Telangana – 501501
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-charcoal-900">Operations & Support Hub</h4>
                  <p className="text-charcoal-600 mt-0.5">
                    Plot 120, Road No. 36, Jubilee Hills, Hyderabad, Telangana – 500033
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-charcoal-900">Phone & WhatsApp Support</h4>
                  <p className="text-charcoal-600 mt-0.5">+91 040-2988-7700 / +91 98490 12345</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-charcoal-900">Email Inquiries</h4>
                  <p className="text-charcoal-600 mt-0.5">support@quantumdairy.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-charcoal-900">Working Hours</h4>
                  <p className="text-charcoal-600 mt-0.5">
                    Early Morning Helpline: 5:00 AM – 9:00 PM (Every day including Sundays)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-cream-200 shadow-card">
          <h3 className="font-serif font-bold text-xl text-forest-950 pb-4 border-b border-cream-200 mb-6">
            Send an Inquiry or Feedback
          </h3>

          {submitted ? (
            <div className="p-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-fresh-600 mx-auto" />
              <h4 className="font-semibold text-forest-950 text-base">Message Sent Successfully</h4>
              <p className="text-xs text-charcoal-600">
                Thank you for contacting Quantum Dairy Farm. We will respond within 2 hours during active support hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radhika Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                  />
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98490 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Topic / Query Type</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 bg-cream-50 focus:outline-none"
                >
                  <option value="Milk Subscription Query">Milk Subscription Query</option>
                  <option value="Pincode Service Area Query">Pincode Service Area Query</option>
                  <option value="Weekend Farm Visit">Weekend Farm Visit Appointment</option>
                  <option value="Commercial HoReCa Bulk Supply">Commercial HoReCa Bulk Supply</option>
                  <option value="Quality or Packaging Feedback">Quality or Packaging Feedback</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">Message Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we assist you with pure farm dairy today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-700/30"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white rounded-xl font-semibold text-xs transition shadow-card flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

