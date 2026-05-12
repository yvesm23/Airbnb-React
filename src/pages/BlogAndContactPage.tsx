export function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#191e25] to-[#151a20] flex items-center justify-center pt-20">
      <div className="text-center">
        <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
          Blog
        </h1>
        <p className="text-white/70" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
          Latest travel stories and tips
        </p>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#191e25] to-[#151a20] flex items-center justify-center pt-20">
      <div className="text-center">
        <h1 className="text-white text-4xl font-bold mb-4" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
          Contact
        </h1>
        <p className="text-white/70" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
          Get in touch with us
        </p>
      </div>
    </div>
  );
}