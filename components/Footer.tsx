import Link from 'next/link';
import { GraduationCap, MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <GraduationCap size={20} />
              </div>
              <span className="text-white font-bold text-lg">ABC Coaching Classes</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Gurgaon&apos;s trusted coaching institute for Class 8–12, IIT-JEE, and NEET.
              Empowering students since 2014.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition"><Facebook size={18} /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition"><Instagram size={18} /></a>
              <a href="#" aria-label="YouTube" className="hover:text-red-400 transition"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                ['/courses', 'Courses'],
                ['/results', 'Results & Toppers'],
                ['/about', 'About Us'],
                ['/admissions', 'Admissions'],
                ['/contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Courses</h4>
            <ul className="space-y-2 text-sm">
              {[
                'Class 8–10 Foundation',
                'Class 11–12 Science',
                'Class 11–12 Commerce',
                'IIT-JEE Preparation',
                'NEET Preparation',
              ].map((c) => (
                <li key={c}>
                  <Link href="/courses" className="hover:text-white transition">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin size={16} className="shrink-0 mt-0.5 text-blue-400" />
                <span>Sector 14, Gurgaon, Haryana – 122001, India</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone size={16} className="shrink-0 text-blue-400" />
                <a href="tel:+919876543210" className="hover:text-white">+91-98765-43210</a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail size={16} className="shrink-0 text-blue-400" />
                <a href="mailto:info@abccoachingclasses.com" className="hover:text-white break-all">
                  info@abccoachingclasses.com
                </a>
              </li>
            </ul>
            <div className="mt-4 bg-gray-800 rounded-lg p-3 text-xs text-gray-400">
              <strong className="text-gray-200 block mb-1">Office Hours</strong>
              Mon–Sat: 8:00 AM – 8:00 PM<br />
              Sunday: 9:00 AM – 1:00 PM
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ABC Coaching Classes, Gurgaon. All rights reserved.
      </div>
    </footer>
  );
}
