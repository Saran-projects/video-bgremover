"use client";

import SequenceScroll from "@/components/SequenceScroll";
import UploadSection from "@/components/UploadSection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative">
      <nav className="absolute top-0 right-0 p-8 z-50 flex gap-8">
        <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/70 hover:text-white font-medium tracking-wide transition-colors">About Us</button>
        <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/70 hover:text-white font-medium tracking-wide transition-colors">Contact Us</button>
      </nav>
      <SequenceScroll />
      
      <section id="upload-section" className="w-full min-h-screen flex flex-col items-center justify-center bg-[#050505] border-t border-white/10 z-10 relative">
        <UploadSection />
      </section>

      <footer className="w-full bg-[#050505] border-t border-white/10 text-white/50 z-10 relative">
        <div className="max-w-4xl mx-auto py-12 px-6 flex flex-col items-center text-center">
          <h3 id="about" className="text-xl font-semibold text-white/80 mb-4 scroll-mt-24">About Us</h3>
          <p className="mb-6 max-w-2xl px-4">
            RemX is an advanced AI web application that automatically and painlessly removes backgrounds from high-definition video sequences. We leverage heavy deep-learning algorithms to produce pristine frames for visual effects and social media editing.
          </p>
          <div className="h-px w-24 bg-white/10 mb-6"></div>
          <h3 id="contact" className="text-xl font-semibold text-white/80 mb-4 scroll-mt-24">Contact Us</h3>
          <p>
            Have a question or business inquiry? Reach out anytime at <a href="mailto:sarante555@gmail.com" className="text-purple-400 font-medium hover:text-purple-300 hover:underline transition-all">sarante555@gmail.com</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
