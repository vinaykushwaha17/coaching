'use client';

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919876543210';
  const message = encodeURIComponent(
    'Hi! I\'m interested in joining ABC Coaching Classes. Please share details.'
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-2xl transition-all duration-300 group px-4 py-3"
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-6 h-6 shrink-0"
      >
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.826.736 5.476 2.027 7.785L0 32l8.45-2.007A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.07 22.426c-.335.942-1.961 1.8-2.706 1.914-.693.107-1.565.152-2.523-.16a22.57 22.57 0 0 1-2.285-.847C12.688 22.02 9.82 18.73 9.6 18.44c-.22-.29-1.8-2.39-1.8-4.56s1.14-3.235 1.545-3.675c.405-.44.884-.55 1.178-.55.295 0 .59.003.848.016.272.014.637-.103.996.76.375.895 1.27 3.095 1.38 3.32.11.224.183.485.037.78-.147.294-.22.476-.44.734-.22.257-.463.575-.66.772-.22.22-.449.459-.192.9.257.44 1.14 1.88 2.45 3.047 1.682 1.5 3.1 1.966 3.54 2.185.44.22.697.184.953-.11.257-.294 1.1-1.284 1.394-1.724.293-.44.586-.367.99-.22.404.147 2.563 1.21 3.004 1.43.44.22.733.33.84.514.11.183.11 1.065-.225 2.007z" />
      </svg>
      <span className="hidden sm:inline text-sm">Chat on WhatsApp</span>
    </a>
  );
}
