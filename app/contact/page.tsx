import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | ABC Coaching Classes Gurgaon',
  description:
    'Contact ABC Coaching Classes in Gurgaon. Call, WhatsApp or fill our contact form. Located in Sector 14, Gurgaon. Open Mon–Sat 8AM–8PM.',
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Address',
    lines: ['Plot 42, Sector 14 Market', 'Gurgaon, Haryana – 122001', 'Near Huda City Centre Metro'],
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+91-98765-43210', '+91-98765-43211 (Admissions)'],
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@abccoachingclasses.com', 'admissions@abccoachingclasses.com'],
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Saturday: 8:00 AM – 8:00 PM', 'Sunday: 9:00 AM – 1:00 PM'],
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Contact Us</h1>
        <p className="text-blue-200 max-w-xl mx-auto">
          Have questions? Our counsellors are ready to help. Reach out via call, WhatsApp, or the form below.
        </p>
        <a
          href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi! I'd like to know more about ABC Coaching Classes.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-lg transition"
        >
          <MessageCircle size={18} /> Chat on WhatsApp — Instant Reply
        </a>
      </section>

      {/* Contact cards */}
      <section className="bg-gray-50 py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {contactInfo.map(({ icon: Icon, title, lines, color, bg }) => (
            <div key={title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className={`${bg} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={color} size={20} />
              </div>
              <h3 className="font-bold text-gray-800 mb-1.5">{title}</h3>
              {lines.map((l) => (
                <p key={l} className="text-gray-600 text-sm">{l}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Form + Map grid */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Contact form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Send Us a Message</h2>
            <p className="text-gray-500 text-sm mb-6">
              Fill in your details and we&apos;ll get back to you within 24 hours.
            </p>
            <ContactForm />
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
            <iframe
              title="ABC Coaching Classes Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.8936893186!2d77.02330637544847!3d28.46112359082087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18e2c7ce6fb1%3A0x6dad04a7ffabc26b!2sSector%2014%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ minHeight: '420px', border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Quick contact strip */}
      <section className="bg-blue-600 py-10 px-4 text-white">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-extrabold">Prefer to Talk Directly?</h2>
            <p className="text-blue-200 text-sm mt-1">Our counsellors are available Mon–Sat, 8 AM – 8 PM.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 bg-white text-blue-700 font-bold px-5 py-2.5 rounded-lg hover:bg-blue-50 transition"
            >
              <Phone size={16} /> Call Now
            </a>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi! I'd like to know more about ABC Coaching Classes.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-5 py-2.5 rounded-lg transition"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
