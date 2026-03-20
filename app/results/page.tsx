import type { Metadata } from 'next';
import Link from 'next/link';
import { Trophy, Star, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Results & Achievements | ABC Coaching Classes Gurgaon',
  description:
    'See the outstanding results of our students in IIT-JEE, NEET, and Class 10/12 board exams. 95% success rate at ABC Coaching Classes, Gurgaon.',
};

const toppers2024 = [
  {
    name: 'Aryan Singh', class: 'IIT-JEE Advanced 2024', score: 'AIR 312',
    details: 'Qualified IIT-JEE Main with 99.2 percentile. Secured seat at IIT Delhi — Computer Science.',
    initials: 'AS', color: 'bg-yellow-400',
  },
  {
    name: 'Kavya Mehta', class: 'NEET 2024', score: '695 / 720',
    details: 'Secured admission to AIIMS Delhi with 695 marks. Studied at ABC for 2 years.',
    initials: 'KM', color: 'bg-pink-400',
  },
  {
    name: 'Rohan Yadav', class: 'Class 12 CBSE PCM', score: '98.4%',
    details: 'School topper. 100/100 in Maths, 99/100 in Physics. National scholarship recipient.',
    initials: 'RY', color: 'bg-blue-400',
  },
  {
    name: 'Diya Sharma', class: 'IIT-JEE Main 2024', score: 'AIR 584',
    details: '99.5 percentile in JEE Main. Pursuing B.Tech at IIT Bombay — Electrical Engineering.',
    initials: 'DS', color: 'bg-green-400',
  },
  {
    name: 'Manish Kumar', class: 'NEET 2024', score: '678 / 720',
    details: 'Joined NIMS University, Jaipur — MBBS. Improved 120 marks in one year at ABC.',
    initials: 'MK', color: 'bg-orange-400',
  },
  {
    name: 'Shreya Agarwal', class: 'Class 10 CBSE', score: '98.2%',
    details: 'Highest marks in Sector 14 zone. Now enrolled in Class 11 Science batch at ABC.',
    initials: 'SA', color: 'bg-purple-400',
  },
];

const results2023 = [
  { name: 'Kartik Jain', exam: 'IIT-JEE', result: 'AIR 712 — IIT Roorkee' },
  { name: 'Pooja Nair', exam: 'NEET', result: '665/720 — BHU Varanasi MBBS' },
  { name: 'Aditya Rao', exam: 'Class 12 CBSE', result: '97.8% — PCM' },
  { name: 'Ritika Singh', exam: 'Class 12 CBSE', result: '96% — PCB' },
  { name: 'Sahil Gupta', exam: 'IIT-JEE Main', result: '99.1 Percentile' },
  { name: 'Anjali Dixit', exam: 'NEET', result: '655/720' },
  { name: 'Varun Sharma', exam: 'Class 10 CBSE', result: '97.4%' },
  { name: 'Meera Agarwal', exam: 'Class 10 CBSE', result: '96.8%' },
];

const stats = [
  { value: '47', label: 'IIT/NIT Selections', emoji: '🏆', year: '2024' },
  { value: '62', label: 'NEET Qualifiers', emoji: '🩺', year: '2024' },
  { value: '120+', label: 'Students scored 90%+', emoji: '📊', year: 'Board 2024' },
  { value: '8', label: 'AIIMS Selections', emoji: '🌟', year: 'Last 3 years' },
];

export default function ResultsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white py-16 px-4 sm:px-6 text-center">
        <Trophy size={44} className="mx-auto mb-4" />
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Results & Achievements</h1>
        <p className="text-yellow-100 max-w-xl mx-auto">
          Our students&apos; success is our greatest achievement. Here are some of the outstanding results from our ABC Coaching family.
        </p>
      </section>

      {/* Result stats */}
      <section className="bg-white border-b border-gray-100 py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-4 bg-gray-50 rounded-xl">
              <div className="text-3xl mb-1">{s.emoji}</div>
              <div className="text-3xl font-extrabold text-blue-700">{s.value}</div>
              <div className="text-sm text-gray-600 font-medium">{s.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{s.year}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Star Toppers 2024 */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-600 text-sm font-semibold uppercase tracking-wider">Class of 2024</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">Star Performers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {toppers2024.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-full ${t.color} text-white text-xl font-black flex items-center justify-center shadow`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-lg">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.class}</div>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl px-4 py-2 inline-block mb-3">
                  <span className="text-blue-700 font-extrabold text-xl">{t.score}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{t.details}</p>
                <div className="flex gap-0.5 mt-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2023 Results table */}
      <section className="bg-white py-14 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-900 mb-8">
            Notable Results — 2023
          </h2>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold">Student Name</th>
                  <th className="text-left px-5 py-3 font-semibold">Exam</th>
                  <th className="text-left px-5 py-3 font-semibold">Achievement</th>
                </tr>
              </thead>
              <tbody>
                {results2023.map((r, i) => (
                  <tr key={r.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-5 py-3 font-medium text-gray-800">{r.name}</td>
                    <td className="px-5 py-3 text-gray-600">{r.exam}</td>
                    <td className="px-5 py-3 text-green-700 font-semibold">{r.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-12 px-4 text-white text-center">
        <h2 className="text-2xl font-extrabold mb-3">Be the Next Success Story</h2>
        <p className="text-blue-100 mb-6">Join ABC Coaching Classes and start your journey to academic excellence today.</p>
        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-lg transition"
        >
          Apply Now <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
