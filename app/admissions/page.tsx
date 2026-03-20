import type { Metadata } from 'next';
import { CheckCircle, Phone, MessageCircle } from 'lucide-react';
import AdmissionForm from '@/components/AdmissionForm';

export const metadata: Metadata = {
  title: 'Admissions 2024–25 | ABC Coaching Classes Gurgaon',
  description:
    'Apply for admission to ABC Coaching Classes Gurgaon. Limited seats available for IIT-JEE, NEET, Class 8–12. Book a free demo class today!',
};

const steps = [
  {
    step: '01',
    title: 'Fill the Form',
    desc: 'Submit your name, phone, class, and preferred course. Takes less than 60 seconds.',
  },
  {
    step: '02',
    title: 'Counsellor Calls You',
    desc: 'Our academic counsellor will call within 24 hours to understand your goals and answer questions.',
  },
  {
    step: '03',
    title: 'Attend Free Demo Class',
    desc: 'Experience our teaching style in a live class — completely free, no commitment needed.',
  },
  {
    step: '04',
    title: 'Confirm Admission',
    desc: 'If you\'re satisfied, confirm your seat. Pay fees and join the batch that fits your schedule.',
  },
];

const benefits = [
  'Free demo class before any payment',
  'Flexible batch timings (morning, evening, weekend)',
  'Study material included in fees',
  'Monthly parent–teacher meetings',
  'Online hybrid mode available',
  'No hidden charges',
];

const seatStatus = [
  { course: 'IIT-JEE Preparation', seats: 4, total: 15, color: 'bg-red-500' },
  { course: 'NEET Preparation', seats: 6, total: 15, color: 'bg-orange-500' },
  { course: 'Class 11–12 Science (Evening)', seats: 8, total: 20, color: 'bg-yellow-500' },
  { course: 'Class 8–10 Foundation (Morning)', seats: 5, total: 20, color: 'bg-red-500' },
  { course: 'Class 11–12 Commerce', seats: 12, total: 20, color: 'bg-green-500' },
];

export default function AdmissionsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full mb-5">
            ⚠️ 2024–25 Admissions Open — Limited Seats!
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Apply for Admission
          </h1>
          <p className="text-blue-200 max-w-xl mx-auto">
            Take the first step towards your dream. Fill the form below and we&apos;ll guide you through the rest — starting with a free demo class.
          </p>
        </div>
      </section>

      {/* Seat Availability */}
      <section className="bg-white border-b border-gray-100 py-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 text-center mb-6">Live Seat Availability</h2>
          <div className="space-y-3">
            {seatStatus.map((s) => {
              const pct = Math.round(((s.total - s.seats) / s.total) * 100);
              return (
                <div key={s.course} className="bg-gray-50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-gray-800 text-sm">{s.course}</span>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full text-white ${s.color}`}>
                        {s.seats} seats left
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${s.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{pct}% filled</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process + Form */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          {/* Process */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8">
              Simple 4-Step Admission Process
            </h2>
            <div className="space-y-6">
              {steps.map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{s.title}</h3>
                    <p className="text-gray-600 text-sm mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">What&apos;s Included in Your Admission</h3>
              <ul className="space-y-2">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-gray-700 text-sm">
                    <CheckCircle size={16} className="text-green-500 shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <div className="font-bold text-orange-700 mb-2">Need to talk first?</div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 bg-white text-gray-800 font-semibold px-4 py-2 rounded-lg text-sm border border-gray-200 hover:border-blue-400 transition"
                >
                  <Phone size={14} /> +91-98765-43210
                </a>
                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi! I want to enquire about admissions at ABC Coaching Classes.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-600 transition"
                >
                  <MessageCircle size={14} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sm:p-8 sticky top-20">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-6 text-center">
              <span className="text-yellow-800 font-bold text-sm">
                🎓 Free Demo Class Included — No Payment Required
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Apply Now</h2>
            <p className="text-gray-500 text-sm mb-6">
              Our counsellor will call you within 24 hours.
            </p>
            <AdmissionForm />
          </div>
        </div>
      </section>
    </>
  );
}
