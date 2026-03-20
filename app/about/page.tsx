import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, ArrowRight, GraduationCap, BookOpen, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | ABC Coaching Classes Gurgaon',
  description:
    'Learn about ABC Coaching Classes — 10+ years of coaching excellence in Gurgaon. Expert IIT/NIT alumni faculty, small batches, and proven results.',
};

const faculty = [
  {
    name: 'Mr. Rajesh Sharma',
    role: 'Director & Physics Faculty',
    qualification: 'B.Tech (IIT Delhi) | M.Sc Physics',
    experience: '15 Years Experience',
    bio: "Founder and lead Physics teacher. Rajesh sir's problem-solving approach has helped 200+ students crack IIT-JEE.",
    initials: 'RS',
    color: 'bg-blue-500',
  },
  {
    name: 'Mrs. Sunita Verma',
    role: 'Chemistry Faculty',
    qualification: 'M.Sc Chemistry (Gold Medalist)',
    experience: '12 Years Experience',
    bio: 'Specialises in Organic & Physical Chemistry. Known for making difficult concepts easy with visual learning techniques.',
    initials: 'SV',
    color: 'bg-purple-500',
  },
  {
    name: 'Mr. Amit Gupta',
    role: 'Mathematics Faculty',
    qualification: 'B.Tech (NIT Kurukshetra)',
    experience: '10 Years Experience',
    bio: 'JEE Main & Advanced specialist. His shortcut techniques and conceptual clarity make Maths the scoring subject for students.',
    initials: 'AG',
    color: 'bg-green-500',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Biology Faculty (NEET)',
    qualification: 'MBBS, M.D. (AIIMS)',
    experience: '8 Years Experience',
    bio: 'AIIMS graduate who brings clinical insights to NEET preparation. Her NCERT-focused approach has produced top NEET scorers.',
    initials: 'PN',
    color: 'bg-pink-500',
  },
];

const usps = [
  {
    icon: '👨‍🏫',
    title: 'IIT/NIT Alumni Faculty',
    desc: 'Our teachers are alumni of premier institutions who bring first-hand knowledge of what it takes to crack top exams.',
  },
  {
    icon: '📐',
    title: 'Small Batch Sizes',
    desc: 'With a maximum of 15–20 students per batch, every student receives personal attention and customised guidance.',
  },
  {
    icon: '📊',
    title: 'Data-Driven Progress Tracking',
    desc: 'Regular tests, AI-powered analysis, and weekly parent reports ensure no student falls behind.',
  },
  {
    icon: '🔁',
    title: 'Continuous Revision Cycles',
    desc: 'Our structured revision system ensures students revisit every topic at least 3 times before the exam.',
  },
  {
    icon: '💡',
    title: 'Concept-First Approach',
    desc: 'We focus on building deep understanding — not rote learning. Students who understand concepts score higher.',
  },
  {
    icon: '🤝',
    title: 'Personalised Mentoring',
    desc: 'Every student gets a dedicated mentor who tracks their academic and emotional wellbeing throughout the year.',
  },
];

const milestones = [
  { year: '2014', event: 'ABC Coaching Classes founded in Sector 14, Gurgaon with 25 students.' },
  { year: '2016', event: 'First IIT-JEE batch: 5 students selected in IIT/NIT. Expanded to 3 classrooms.' },
  { year: '2018', event: 'NEET batch introduced. 100+ students enrolled. Google Rating: 4.8★' },
  { year: '2020', event: 'Launched online hybrid mode during COVID. 0% disruption to studies.' },
  { year: '2022', event: '300+ students milestone. New branch opened in Sector 56, Gurgaon.' },
  { year: '2024', event: '500+ students trained. 47 IIT/NIT selections. 62 NEET qualifiers.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <GraduationCap size={44} className="mx-auto mb-4 text-yellow-300" />
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">About ABC Coaching Classes</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Founded in 2014 in the heart of Gurgaon, we have been shaping academic futures for over a decade.
            Our mission: make quality education accessible, measurable, and transformative.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Our Story</span>
            <h2 className="text-3xl font-extrabold mt-2 mb-6 text-gray-900">
              From a Small Classroom to Gurgaon&apos;s Trusted Coaching Institute
            </h2>
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                ABC Coaching Classes was founded in 2014 by Mr. Rajesh Sharma — an IIT Delhi graduate with a
                passion for teaching. Starting with just 25 students in a single classroom in Sector 14,
                the institute has grown into one of Gurgaon&apos;s most trusted coaching centres.
              </p>
              <p>
                Our philosophy has always been simple: <strong className="text-gray-800">every student has the
                potential to excel</strong> — they just need the right guidance, environment, and belief.
                We provide all three.
              </p>
              <p>
                Today, with 500+ alumni in top colleges across India including IITs, AIIMSs, NITs and leading
                universities, we continue to uphold our commitment to academic excellence.
              </p>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: BookOpen, val: '500+', label: 'Students Trained' },
              { icon: Award, val: '95%', label: 'Success Rate' },
              { icon: GraduationCap, val: '47', label: 'IIT/NIT Selections (2024)' },
              { icon: CheckCircle, val: '10+', label: 'Years of Excellence' },
            ].map(({ icon: Icon, val, label }) => (
              <div key={label} className="bg-blue-50 rounded-2xl p-5 text-center">
                <Icon className="mx-auto text-blue-600 mb-2" size={24} />
                <div className="text-3xl font-extrabold text-blue-700">{val}</div>
                <div className="text-xs text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">Meet the Faculty</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Experienced, passionate educators who go beyond the textbook.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((f) => (
              <div key={f.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className={`w-16 h-16 rounded-full ${f.color} text-white text-xl font-black flex items-center justify-center mx-auto mb-4 shadow-md`}>
                  {f.initials}
                </div>
                <h3 className="font-bold text-gray-800">{f.name}</h3>
                <p className="text-blue-600 text-sm font-medium">{f.role}</p>
                <p className="text-gray-400 text-xs mt-1 mb-1">{f.qualification}</p>
                <span className="inline-block bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                  {f.experience}
                </span>
                <p className="text-gray-600 text-xs leading-relaxed">{f.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Why Us</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 text-gray-900">
              The ABC Coaching Difference
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {usps.map((u) => (
              <div key={u.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="text-3xl mb-3">{u.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{u.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-blue-50 py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Our Journey</h2>
          </div>
          <div className="relative border-l-2 border-blue-300 pl-6 space-y-8">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <span className="absolute -left-[1.65rem] top-0.5 w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow" />
                <span className="text-blue-700 font-bold text-sm">{m.year}</span>
                <p className="text-gray-700 text-sm mt-1 leading-relaxed">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-12 px-4 text-white text-center">
        <h2 className="text-2xl font-extrabold mb-3">Experience the ABC Coaching Difference</h2>
        <p className="text-blue-100 mb-6">Book a free demo class and see why 500+ students choose us every year.</p>
        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-lg transition"
        >
          Book Free Demo Class <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
