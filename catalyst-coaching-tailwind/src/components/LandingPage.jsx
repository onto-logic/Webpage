import { useState, useEffect, useRef } from "react";

function useFadeUp(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, visible] = useFadeUp();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex justify-between items-center backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "bg-[#FDFCF9]/95 border-b border-[#1A1814]/10"
          : "bg-[#FDFCF9]/80 border-b border-transparent"
      }`}
    >
      <a href="#" className="font-serif text-xl text-[#1A1814] tracking-wide no-underline">
        Catalyst Coaching
      </a>
      <div className="hidden md:flex gap-8 items-center">
        {["Approach", "Programs", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-xs font-normal text-[#7A7570] no-underline tracking-wider uppercase hover:text-[#1A1814] transition-colors"
          >
            {item}
          </a>
        ))}
        <a
          href="#contact"
          className="text-xs font-medium text-[#FDFCF9] bg-[#1A1814] px-5 py-2.5 rounded-sm no-underline hover:bg-[#2E6B5E] transition-colors"
        >
          Book a call
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const pills = [
    { label: "Trauma-informed & nervous system–led", teal: false },
    { label: "Life transitions & executive coaching", teal: true },
    { label: "Organic Intelligence certified", teal: false },
    { label: "BSc Health Science", teal: true },
  ];

  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-20">
      {/* Left */}
      <div className="px-6 md:px-12 lg:pl-20 lg:pr-16 py-16 lg:py-24 flex flex-col justify-center lg:border-r lg:border-[#1A1814]/10">
        <FadeUp>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-6 flex items-center gap-3">
            <span className="block w-8 h-px bg-[#8B6F4E]" />
            Nervous system–informed coaching
          </p>
        </FadeUp>
        <FadeUp delay={120}>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-[#1A1814] mb-6 -tracking-[0.01em]">
            You know what
            <br />
            you need to do.
            <br />
            <em className="italic text-[#8B6F4E]">
              So why can't
              <br />
              you move?
            </em>
          </h1>
        </FadeUp>
        <FadeUp delay={240}>
          <p className="text-[17px] text-[#3D3A34] leading-[1.75] max-w-md mb-12 font-light">
            When you're frozen at a crossroads — or facing a decision loaded with fear, conflict, and identity — the problem isn't information. It's charge. We work with what's actually holding you still.
          </p>
        </FadeUp>
        <FadeUp delay={360}>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a
              href="#contact"
              className="inline-block px-8 py-3.5 bg-[#1A1814] text-[#FDFCF9] no-underline text-sm font-medium tracking-wide rounded-sm hover:bg-[#2E6B5E] hover:-translate-y-0.5 transition-all"
            >
              Book a discovery call
            </a>
            <a
              href="#programs"
              className="inline-block px-8 py-3.5 border border-[#1A1814]/10 text-[#3D3A34] no-underline text-sm font-normal tracking-wide rounded-sm hover:border-[#1A1814] hover:text-[#1A1814] transition-colors"
            >
              Explore programs
            </a>
          </div>
        </FadeUp>
      </div>

      {/* Right */}
      <FadeUp delay={200}>
        <div className="bg-[#F7F4EE] flex items-center justify-center p-8 md:p-16 relative overflow-hidden h-full min-h-[500px] lg:min-h-0">
          <div
            className="absolute w-[400px] h-[400px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              background: "radial-gradient(circle, rgba(139,111,78,0.12) 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10 text-center">
            <p className="font-serif text-2xl font-light italic text-[#3D3A34] leading-[1.6] max-w-xs mx-auto mb-10">
              "People find their clarity not by thinking harder — but by settling deeper."
            </p>
            <div className="flex flex-col gap-2.5 items-start">
              {pills.map((p, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#FDFCF9] border border-[#1A1814]/10 rounded-full text-[13px] text-[#3D3A34]"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: p.teal ? "#4A9B8A" : "#C4A882" }}
                  />
                  {p.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

function AboutStrip() {
  const creds = [
    { title: "Training", detail: "Organic Intelligence (Steve Hoskinson)" },
    { title: "Education", detail: "BSc Health Science" },
    { title: "Specialisms", detail: "Trauma, CPTSD, neurodevelopment, existential philosophy" },
  ];

  return (
    <section
      id="approach"
      className="px-6 md:px-12 lg:px-20 py-12 lg:py-20 bg-[#1A1814] text-[#FDFCF9] grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 items-start"
    >
      <FadeUp>
        <p className="text-xs font-medium tracking-widest uppercase text-[#C4A882] pt-2">
          The practitioner
        </p>
      </FadeUp>
      <FadeUp delay={150}>
        <p className="font-serif text-2xl md:text-[1.625rem] font-light leading-[1.65] text-[#FDFCF9]/90 mb-8">
          With a background in health science, Organic Intelligence, and years navigating the biology of trauma, stress, and human behaviour — I bring something most coaches can't:{" "}
          <strong className="font-medium text-[#FDFCF9]">
            the capacity to sit with you inside what's most charged, without flinching.
          </strong>{" "}
          People tell me they feel safe. They share things they've never said aloud. That's not incidental — it's the work.
        </p>
        <div className="flex flex-wrap gap-8">
          {creds.map((c, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[13px] font-medium text-[#C4A882] tracking-wide">
                {c.title}
              </span>
              <span className="text-sm text-[#FDFCF9]/60 font-light">{c.detail}</span>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}

function PainSection() {
  const items = [
    "I keep cycling through the same decision and can't land anywhere.",
    "Something collapsed — my marriage, my career, my sense of self — and I don't know who I am now.",
    "I know what I want to say to them. I just can't seem to say it.",
    "I'm a decisive person. I don't know why this particular thing has me paralyzed.",
    "I've done the therapy. I've read the books. I still can't seem to move.",
    "My gut is telling me something but I can't trust it anymore.",
  ];

  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 lg:py-24 bg-[#FDFCF9]">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 mb-12 lg:mb-16 items-end">
        <FadeUp>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-3">
            Who this is for
          </p>
          <h2 className="font-serif text-4xl md:text-[2.75rem] font-light leading-[1.2] text-[#1A1814]">
            You're not broken.
            <br />
            You're <em className="italic text-[#8B6F4E]">frozen.</em>
          </h2>
        </FadeUp>
        <FadeUp delay={150}>
          <p className="text-base text-[#3D3A34] leading-[1.75] font-light max-w-lg">
            There's a difference between not knowing what to do and not being able to do what you know. Most people who come to me are the second kind. Intelligent, self-aware — and stuck in a loop that thinking hasn't been able to break.
          </p>
        </FadeUp>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1A1814]/10 border border-[#1A1814]/10">
        {items.map((text, i) => (
          <FadeUp key={i} delay={i * 60}>
            <div className="bg-[#FDFCF9] p-8 transition-colors hover:bg-[#F7F4EE] h-full">
              <p className="font-serif text-4xl font-light text-[#C4A882] leading-none mb-4">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="font-serif text-base font-normal leading-[1.6] text-[#3D3A34] italic">
                "{text}"
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function TrackCard({ track }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-[#FDFCF9] border border-[#1A1814]/10 p-10 relative overflow-hidden rounded-sm transition-all duration-200"
      style={{
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 40px rgba(26,24,20,0.08)" : "none",
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: track.color }}
      />
      <p
        className="text-xs font-medium tracking-widest uppercase mb-2"
        style={{ color: track.color }}
      >
        {track.type}
      </p>
      <h3 className="font-serif text-3xl font-normal text-[#1A1814] mb-4 leading-tight">
        {track.name}
      </h3>
      <p className="text-[15px] text-[#3D3A34] leading-[1.7] mb-7 font-light">
        {track.desc}
      </p>
      <div className="flex gap-6 pt-6 border-t border-[#1A1814]/5 mb-7">
        {track.meta.map((m, i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider text-[#7A7570]">
              {m.label}
            </span>
            <span className="text-[15px] font-medium text-[#1A1814]">{m.value}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 mb-7">
        {track.phases.map((phase, i) => (
          <div key={i} className="flex items-center gap-3 text-sm text-[#3D3A34]">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: track.dotColor }}
            />
            {phase}
          </div>
        ))}
      </div>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-sm font-medium no-underline hover:gap-3 transition-all"
        style={{ color: track.color }}
      >
        Apply for this program →
      </a>
    </div>
  );
}

function TracksSection() {
  const tracks = [
    {
      type: "Life transitions",
      name: "Unstuck — navigating the crossroads",
      desc: "A 12-week deep-dive for people in the middle of a major life transition — midlife, divorce, career collapse, identity unravelling. We work through the biology of being frozen, excavate what's actually stuck, and build the capacity to move with clarity.",
      meta: [
        { label: "Duration", value: "12 weeks" },
        { label: "Sessions", value: "10 sessions" },
        { label: "Format", value: "1-on-1, video" },
      ],
      phases: [
        "Orient — establish safety, map the freeze",
        "Excavate — find the sticking point",
        "Metabolize — work with the charge somatically",
        "Navigate — make decisions, build momentum",
        "Integrate — close, consolidate, continue",
      ],
      color: "#2E6B5E",
      dotColor: "#4A9B8A",
    },
    {
      type: "Executive coaching",
      name: "Catalyst — decisions under charge",
      desc: "An 8-session intensive for executives and leaders facing a high-stakes decision that's become emotionally or relationally charged. We go where strategy frameworks can't — into the body, the loyalties, the identity — and surface the clarity that's always been there.",
      meta: [
        { label: "Duration", value: "Intensive" },
        { label: "Sessions", value: "8 sessions" },
        { label: "Format", value: "1-on-1, flexible" },
      ],
      phases: [
        "Assess — map the decision and its charge",
        "Discharge — work with the highly charged material",
        "Clarify — access the intuitive signal underneath",
        "Decide — own the decision, prepare to lead it",
      ],
      color: "#8B6F4E",
      dotColor: "#C4A882",
    },
  ];

  return (
    <section id="programs" className="px-6 md:px-12 lg:px-20 py-16 lg:py-24 bg-[#F7F4EE]">
      <FadeUp>
        <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-3">
          Programs
        </p>
        <h2 className="font-serif text-4xl md:text-[2.75rem] font-light leading-[1.2] text-[#1A1814] mb-12">
          Two tracks.
          <br />
          <em className="italic text-[#8B6F4E]">One methodology.</em>
        </h2>
      </FadeUp>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {tracks.map((track, i) => (
          <FadeUp key={i} delay={i * 150}>
            <TrackCard track={track} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function MethodSection() {
  const methods = [
    {
      num: "01 — Nervous system first",
      name: "You can't think your way out of a freeze",
      desc: "The shutdown response is biological, not logical. We work with Organic Intelligence principles to gently discharge what the nervous system is holding — before any insight work begins. Regulation comes first.",
    },
    {
      num: "02 — Charge as information",
      name: "What's charged is what matters",
      desc: "Wherever you feel the most resistance, fear, or intensity — that's not an obstacle to the work. That's the work. We move toward the charge rather than around it, which is why progress comes faster than expected.",
    },
    {
      num: "03 — Intuition as compass",
      name: "The answer is already in you",
      desc: "Your intuition hasn't failed. It's been drowned out — by fear, by other people's voices, by the analytical loop. Once the charge clears, most people find they already know. The work is learning to trust that signal again.",
    },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 lg:py-24 bg-[#FDFCF9]">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 mb-12 lg:mb-16 items-end">
        <FadeUp>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-3">
            The approach
          </p>
          <h2 className="font-serif text-4xl md:text-[2.75rem] font-light leading-[1.2] text-[#1A1814]">
            Why this
            <br />
            <em className="italic text-[#8B6F4E]">works differently</em>
          </h2>
        </FadeUp>
        <FadeUp delay={150}>
          <p className="text-base text-[#3D3A34] leading-[1.75] font-light max-w-lg">
            Most coaching works on the mind. This works on the whole system — the biology underneath the thinking, the charge held in the body, and the knowing that's always been there under the noise.
          </p>
        </FadeUp>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {methods.map((m, i) => (
          <FadeUp key={i} delay={i * 120}>
            <div>
              <div className="w-8 h-px bg-[#C4A882] mb-5" />
              <p className="text-base text-[#C4A882] mb-4 tracking-wide">{m.num}</p>
              <h3 className="font-serif text-2xl font-normal text-[#1A1814] mb-3 leading-snug">
                {m.name}
              </h3>
              <p className="text-[15px] text-[#3D3A34] leading-[1.75] font-light">
                {m.desc}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 lg:py-24 bg-[#2E6B5E] text-center">
      <FadeUp>
        <p className="font-serif text-3xl md:text-4xl font-light italic text-[#FDFCF9] max-w-3xl mx-auto mb-8 leading-[1.5]">
          "The goal isn't to help you decide faster. It's to help you become someone who can hear themselves clearly — even in the middle of everything."
        </p>
        <p className="text-[13px] font-normal tracking-wider uppercase text-[#FDFCF9]/55">
          On the practice
        </p>
      </FadeUp>
    </section>
  );
}

function WhomSection() {
  const forYou = [
    "You're in the middle of a significant transition and feel frozen, unclear, or untethered",
    "You're facing a high-stakes decision that's become emotionally or relationally loaded",
    "You've done the intellectual work and something deeper still has you stuck",
    "You want to access your own clarity — not be told what to do",
    "You're willing to feel uncomfortable in service of getting unstuck",
  ];
  const notYou = [
    "You're looking for advice, answers, or someone to tell you what to do",
    "You want a structured productivity or accountability program",
    "You're in acute mental health crisis (therapy is the right first step)",
    "You're looking for quick fixes or bypassing the real work",
    "You need a coach who will validate every choice you make",
  ];

  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 lg:py-24 bg-[#F7F4EE] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      <FadeUp>
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-3">
            This is for you if...
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light leading-[1.2] text-[#1A1814]">
            You're ready to
            <br />
            <em className="italic text-[#8B6F4E]">go deeper</em>
          </h2>
          <div className="mt-10 flex flex-col gap-4">
            {forYou.map((text, i) => (
              <div
                key={i}
                className="flex gap-4 items-start p-5 bg-[#FDFCF9] border border-[#1A1814]/5"
              >
                <div className="w-5 h-5 rounded-full bg-[#D8EDE9] flex items-center justify-center flex-shrink-0 text-[10px] text-[#2E6B5E] mt-px">
                  ✓
                </div>
                <p className="text-[15px] text-[#3D3A34] leading-[1.6] font-light">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
      <FadeUp delay={200}>
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B6F4E] mb-3">
            This isn't for you if...
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light leading-[1.2] text-[#1A1814]">
            Not the right
            <br />
            <em className="italic text-[#8B6F4E]">fit for everyone</em>
          </h2>
          <div className="mt-10 flex flex-col gap-3">
            {notYou.map((text, i) => (
              <div key={i} className="flex gap-4 items-start py-4 px-5">
                <div className="w-4 h-px bg-[#7A7570] flex-shrink-0 mt-3" />
                <p className="text-[15px] text-[#7A7570] leading-[1.6] font-light">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

function CTASection() {
  return (
    <section
      id="contact"
      className="px-6 md:px-12 lg:px-20 py-20 lg:py-28 bg-[#FDFCF9] text-center"
    >
      <FadeUp>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-light leading-[1.2] text-[#1A1814] max-w-2xl mx-auto mb-6">
          Ready to find out what's
          <br />
          <em className="italic text-[#8B6F4E]">actually in the way?</em>
        </h2>
        <p className="text-base text-[#7A7570] max-w-md mx-auto mb-12 leading-[1.7] font-light">
          Start with a 45-minute discovery call. No commitment — just a real conversation about where you are and whether this is the right fit.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
          <a
            href="mailto:hello@catalystcoaching.com"
            className="px-10 py-4 bg-[#1A1814] text-[#FDFCF9] no-underline text-[15px] font-medium tracking-wide rounded-sm hover:bg-[#2E6B5E] hover:-translate-y-0.5 transition-all"
          >
            Book a discovery call
          </a>
          <a
            href="mailto:hello@catalystcoaching.com"
            className="px-10 py-4 border border-[#1A1814]/10 text-[#3D3A34] bg-transparent no-underline text-[15px] font-normal tracking-wide rounded-sm hover:border-[#1A1814] hover:text-[#1A1814] transition-colors"
          >
            Send a message
          </a>
        </div>
      </FadeUp>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-20 py-10 border-t border-[#1A1814]/5 flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
      <span className="font-serif text-lg font-normal text-[#1A1814]">
        Catalyst Coaching
      </span>
      <span className="text-[13px] text-[#7A7570] font-light">
        Vancouver, BC · Serving clients worldwide via video
      </span>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="font-sans bg-[#FDFCF9] text-[#1A1814] overflow-x-hidden">
      <Nav />
      <Hero />
      <AboutStrip />
      <PainSection />
      <TracksSection />
      <MethodSection />
      <QuoteSection />
      <WhomSection />
      <CTASection />
      <Footer />
    </div>
  );
}
