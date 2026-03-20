import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Users, ArrowRight, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Courses | ABC Coaching Classes Gurgaon',
  description:
    'Explore our courses: Class 8–10 Foundation, Class 11–12 Science/Commerce, IIT-JEE, and NEET preparation. Expert coaching in Gurgaon.',
};

const courses = [
  {
    emoji: '📚',
    title: 'Class 8–10 Foundation',
    subtitle: 'Build the Base. Win the Race.',
    description:
      'A strong foundation in Class 8–10 is the key to cracking competitive exams later. Our Foundation program covers Maths, Science, English, and Social Science with CBSE & ICSE alignment, focusing on conceptual clarity over rote learning.',
    duration: '1 Academic Year (Apr – Mar)',
    batchSize: 'Max 20 students',
    fees: '₹3,500/month',
    subjects: ['Mathematics', 'Science (Physics, Chemistry, Biology)', 'English', 'Social Science'],
    highlights: [
      'CBSE & ICSE Board coverage',
      'Weekly tests & report cards',
      'Doubt-clearing sessions daily',
      'Olympiad preparation included',
    ],
    badge: 'Most Popular',
    badgeColor: 'bg-green-100 text-green-700',
    borderColor: 'border-green-500',
  },
  {
    emoji: '🔬',
    title: 'Class 11–12 Science',
    subtitle: 'Excel in Boards. Crack Entrances.',
    description:
      'Comprehensive coaching for Class 11–12 PCM and PCB streams. Our curriculum is designed to simultaneously prepare students for CBSE Board exams and competitive entrance tests like IIT-JEE and NEET.',
    duration: '2 Years (Class 11 + 12)',
    batchSize: 'Max 18 students',
    fees: 'Contact for details',
    subjects: ['Physics', 'Chemistry', 'Mathematics / Biology', 'English'],
    highlights: [
      'Board + entrance dual preparation',
      'Weekly mock tests with analysis',
      'PYQ (Previous Year Questions) practice',
      'Individual performance tracking',
    ],
    badge: '',
    badgeColor: '',
    borderColor: 'border-blue-500',
  },
  {
    emoji: '📊',
    title: 'Class 11–12 Commerce',
    subtitle: 'Master Commerce. Score 95%+',
    description:
      'Tailored coaching for Commerce stream students covering Accountancy, Economics, Business Studies, and Maths. Focus on board excellence and preparation for CA Foundation, CS Foundation & other commerce entrances.',
    duration: '2 Years (Class 11 + 12)',
    batchSize: 'Max 20 students',
    fees: '₹4,000/month',
    subjects: ['Accountancy', 'Economics', 'Business Studies', 'Mathematics / IP'],
    highlights: [
      'Case-study based learning',
      'CA Foundation guidance',
      'Regular assignments & revision',
      'Board paper practice',
    ],
    badge: 'New Batch',
    badgeColor: 'bg-purple-100 text-purple-700',
    borderColor: 'border-purple-500',
  },
  {
    emoji: '🚀',
    title: 'IIT-JEE Preparation',
    subtitle: 'IIT-JEE Main & Advanced.',
    description:
      'Our IIT-JEE program is one of the most rigorous in Gurgaon. Taught by IIT/NIT alumni with years of experience, we cover the complete JEE syllabus with daily problem-solving sessions, timed tests, and performance analytics.',
    duration: '2 Years (Class 11–12) / 1-Year Dropper',
    batchSize: 'Max 15 students',
    fees: 'Contact for details',
    subjects: ['Physics (JEE Level)', 'Chemistry (JEE Level)', 'Mathematics (JEE Level)'],
    highlights: [
      'Taught by IIT/NIT alumni',
      'Daily problem-solving sessions',
      'JEE Main + Advanced full syllabus',
      'All-India rank mock tests',
    ],
    badge: 'Limited Seats',
    badgeColor: 'bg-red-100 text-red-700',
    borderColor: 'border-red-500',
  },
  {
    emoji: '🩺',
    title: 'NEET Preparation',
    subtitle: 'Your Path to Medical College.',
    description:
      'Specialised NEET coaching with a strong emphasis on Biology, supported by expert Physics and Chemistry teaching. Regular NEET-pattern mock tests, NCERT mastery sessions, and concept maps ensure complete exam readiness.',
    duration: '2 Years / 1-Year Dropper Batch',
    batchSize: 'Max 15 students',
    fees: 'Contact for details',
    subjects: ['Biology (Botany + Zoology)', 'Physics (NEET Level)', 'Chemistry (NEET Level)'],
    highlights: [
      'NCERT line-by-line coverage',
      'NEET-pattern weekly mocks',
      'Biology diagram mastery',
      'Top medical college guidance',
    ],
    badge: 'High Demand',
    badgeColor: 'bg-orange-100 text-orange-700',
    borderColor: 'border-orange-500',
  },
];

export default function CoursesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Our Courses</h1>
        <p className="text-blue-200 max-w-xl mx-auto">
          From school foundations to top entrance exam coaching — we have the right program for every student.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 bg-yellow-400 text-gray-900 font-bold px-5 py-2.5 rounded-lg">
          ⚠️ Limited Seats Available — Enrol Now
        </div>
      </section>

      {/* Courses */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          {courses.map((c) => (
            <div
              key={c.title}
              className={`bg-white rounded-2xl shadow-sm border-l-4 ${c.borderColor} overflow-hidden`}
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-3xl">{c.emoji}</span>
                      <div>
                        <h2 className="text-xl font-extrabold text-gray-900">{c.title}</h2>
                        <p className="text-gray-500 text-sm">{c.subtitle}</p>
                      </div>
                    </div>
                  </div>
                  {c.badge && (
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${c.badgeColor}`}>
                      {c.badge}
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">{c.description}</p>

                <div className="grid sm:grid-cols-3 gap-6 mb-6">
                  {/* Subjects */}
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">Subjects Covered</h4>
                    <ul className="space-y-1">
                      {c.subjects.map((s) => (
                        <li key={s} className="flex items-center gap-1.5 text-gray-600 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">Highlights</h4>
                    <ul className="space-y-1">
                      {c.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-1.5 text-gray-600 text-sm">
                          <CheckCircle size={13} className="text-green-500 shrink-0" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Info */}
                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-gray-500 text-xs mb-0.5">
                        <Clock size={12} /> Duration
                      </div>
                      <div className="font-semibold text-gray-800 text-sm">{c.duration}</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-gray-500 text-xs mb-0.5">
                        <Users size={12} /> Batch Size
                      </div>
                      <div className="font-semibold text-gray-800 text-sm">{c.batchSize}</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
                      <div className="text-blue-600 text-xs font-semibold mb-0.5">Monthly Fees</div>
                      <div className="font-bold text-blue-700 text-sm">{c.fees}</div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg transition text-sm"
                >
                  Enrol in This Course <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-12 px-4 text-white text-center">
        <h2 className="text-2xl font-extrabold mb-3">Not Sure Which Course to Choose?</h2>
        <p className="text-blue-100 mb-6">Talk to our academic counsellor — free of charge, no obligation.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/admissions"
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-3 rounded-lg transition"
          >
            Book Free Counselling Session
          </Link>
          <a
            href="tel:+919876543210"
            className="bg-white/10 border border-white/30 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-lg transition"
          >
            Call +91-98765-43210
          </a>
        </div>
      </section>
    </>
  );
}
