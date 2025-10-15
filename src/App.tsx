import { useState, useEffect } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Logo from './components/Logo';
import ClientCarousel from './components/ClientCarousel';
import TechnologyCarousel from './components/TechnologyCarousel';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <div
        className="custom-cursor fixed w-32 h-32 bg-white/5 rounded-full pointer-events-none mix-blend-difference z-50 transition-transform duration-300"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {cursorText && (
          <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
            {cursorText}
          </div>
        )}
      </div>

      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-500 ${
          scrolled ? 'bg-black/98 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[90%] mx-auto py-6 flex justify-between items-center">
          <Logo className="h-10" variant="light" />
          <a
            href="https://aesthetics.strategyguys.agency/widget/bookings/your-free-ai-strategy-session"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm tracking-[0.2em] text-white/80 hover:text-white transition-colors duration-300"
            onMouseEnter={() => setCursorText('BOOK')}
            onMouseLeave={() => setCursorText('')}
          >
            BOOK CALL
          </a>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px)`,
          }}
        />

        <div className="max-w-[95%] mx-auto relative z-10">
          <div className="grid grid-cols-12 gap-4 items-center">
            <div className="col-span-12 lg:col-span-7">
              <div className="space-y-6">
                <h1
                  className="text-[clamp(3rem,12vw,11rem)] font-black leading-[0.85] tracking-tighter"
                  style={{ wordSpacing: '100vw' }}
                >
                  WHAT IF
                </h1>
                <div className="pl-8 lg:pl-20">
                  <p className="text-[clamp(1.5rem,4vw,3.5rem)] font-bold leading-tight text-white/60">
                    YOU HAD
                  </p>
                  <h2 className="text-[clamp(2rem,6vw,6rem)] font-black leading-none mt-2">
                    50 MARKETING
                    <br />
                    EXPERTS
                  </h2>
                </div>
              </div>

              <div className="mt-12 pl-8 lg:pl-20 space-y-4">
                <div className="flex items-baseline gap-4">
                  <span className="text-[clamp(2rem,5vw,4.5rem)] font-black">+</span>
                  <h2 className="text-[clamp(2rem,5vw,5rem)] font-black leading-none">
                    20 SALES REPS
                  </h2>
                </div>
              </div>

              <div className="mt-16 pl-8 lg:pl-20">
                <p className="text-[clamp(1rem,2.5vw,2rem)] text-white/70 max-w-2xl leading-tight">
                  WORKING FOR YOU
                  <br />
                  <span className="text-white font-bold">24/7/365</span>
                </p>
              </div>

              <div className="mt-20 pl-8 lg:pl-20">
                <p className="text-white/50 text-xl mb-6">FOR THE COST OF</p>
                <p className="text-[clamp(2rem,5vw,5rem)] font-black leading-none">
                  ONE
                  <br />
                  EMPLOYEE
                </p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:pl-12">
              <div className="space-y-8">
                <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-500">
                  <div className="text-6xl font-black text-green-400 mb-2">$3M+</div>
                  <div className="text-sm text-white/60 tracking-widest">MANAGED BY AI</div>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-500">
                  <div className="text-5xl font-black mb-2">35,000+</div>
                  <div className="text-sm text-white/60 tracking-widest">LEADS GENERATED</div>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-500">
                  <div className="text-4xl font-black mb-2">GOOGLE</div>
                  <div className="text-sm text-white/60 tracking-widest">CERTIFIED PARTNER</div>
                </div>

                <button
                  className="w-full bg-white text-black py-6 text-center font-bold tracking-wider hover:bg-white/90 transition-all duration-300 group"
                  onMouseEnter={() => setCursorText('GO')}
                  onMouseLeave={() => setCursorText('')}
                >
                  <span className="inline-block group-hover:translate-x-2 transition-transform duration-300">
                    SEE HOW IT WORKS
                  </span>
                  <ArrowRight className="inline w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </button>

                <button
                  className="w-full border border-white/30 text-white py-6 text-center font-bold tracking-wider hover:bg-white/5 transition-all duration-300 group"
                  onMouseEnter={() => setCursorText('WATCH')}
                  onMouseLeave={() => setCursorText('')}
                >
                  <span className="inline-block group-hover:scale-105 transition-transform duration-300">
                    WATCH 3-MIN DEMO
                  </span>
                  <Play className="inline w-5 h-5 ml-3 group-hover:scale-110 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-32 text-center">
            <p className="text-white/40 text-sm tracking-[0.3em] mb-4">
              WORLD'S FIRST FULLY AI-AUTOMATED AGENCY
            </p>
          </div>
        </div>
      </section>

      <TechnologyCarousel />

      <section className="py-32 relative">
        <div className="max-w-[90%] mx-auto">
          <div className="mb-20">
            <h2 className="text-[clamp(2rem,8vw,8rem)] font-black leading-[0.9] max-w-5xl">
              EVERYTHING
              <br />
              YOU KNOW
              <br />
              <span className="text-white/30">IS OBSOLETE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12">
            <div className="space-y-6">
              <div className="text-7xl font-black">50+</div>
              <p className="text-xl text-white/70 leading-relaxed">
                AD CAMPAIGNS managed simultaneously, making thousands of micro-optimizations per
                hour that no human could ever spot. 24/7 without sleep.
              </p>
            </div>

            <div className="space-y-6">
              <div className="text-7xl font-black">500+</div>
              <p className="text-xl text-white/70 leading-relaxed">
                CONTENT PIECES created this week. All on-brand. All compliant. All optimized.
                This week alone.
              </p>
            </div>

            <div className="space-y-6">
              <div className="text-7xl font-black">200+</div>
              <p className="text-xl text-white/70 leading-relaxed">
                CONVERSATIONS happening right now. Qualifying, handling objections, booking
                consultations. Never stops.
              </p>
            </div>
          </div>

          <div className="mt-32 text-center">
            <p className="text-[clamp(2rem,5vw,5rem)] font-black mb-8">
              THIS ISN'T SCIENCE FICTION
            </p>
            <p className="text-[clamp(1.5rem,4vw,4rem)] font-black text-white/40">
              THIS IS WHAT WE'VE BUILT
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white text-black relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-black/5 rounded-full blur-[150px]"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />

        <div className="max-w-[90%] mx-auto relative z-10">
          <div className="mb-20">
            <h2 className="text-[clamp(2rem,6vw,6rem)] font-black leading-[0.9] mb-8">
              THE OLD WAY
              <br />
              <span className="text-black/30">vs</span>
              <br />
              THE NEW WAY
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="mb-12">
                <div className="text-8xl font-black mb-4 text-red-600">✕</div>
                <h3 className="text-4xl font-black">HUMANS</h3>
              </div>

              <div className="space-y-8">
                <div className="border-l-4 border-black/20 pl-6">
                  <div className="text-2xl font-bold mb-2">AD MANAGER</div>
                  <div className="text-xl text-black/60 mb-2">$5,000-8,000/month</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Works 40 hours/week</li>
                    <li>Manages 5-10 campaigns max</li>
                    <li>Checks ads 2-3 times per day</li>
                    <li>Takes weekends off</li>
                  </ul>
                </div>

                <div className="border-l-4 border-black/20 pl-6">
                  <div className="text-2xl font-bold mb-2">CONTENT CREATOR</div>
                  <div className="text-xl text-black/60 mb-2">$3,000-6,000/month</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Creates 10-15 posts per week</li>
                    <li>Needs creative breaks</li>
                    <li>Inconsistent quality</li>
                  </ul>
                </div>

                <div className="border-l-4 border-black/20 pl-6">
                  <div className="text-2xl font-bold mb-2">SALES TEAM</div>
                  <div className="text-xl text-black/60 mb-2">$4,000-7,000/month per person</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Works 9-5 (misses after-hours)</li>
                    <li>Handles 20-30 calls per day max</li>
                    <li>Forgets to follow up</li>
                  </ul>
                </div>

                <div className="bg-red-600/10 p-6 border-l-4 border-red-600">
                  <div className="text-3xl font-black">$12K-21K/month</div>
                  <div className="text-black/60 mt-2">3 humans with human limitations</div>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-12">
                <div className="text-8xl font-black mb-4 text-green-600">✓</div>
                <h3 className="text-4xl font-black">AI AGENTS</h3>
              </div>

              <div className="space-y-8">
                <div className="border-l-4 border-green-600 pl-6">
                  <div className="text-2xl font-bold mb-2">AD MANAGEMENT</div>
                  <div className="text-xl text-green-600 mb-2">INCLUDED</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Work 24/7/365 without breaks</li>
                    <li>Manage unlimited campaigns</li>
                    <li>Analyze every 60 seconds</li>
                    <li>Never sleep, never quit</li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-600 pl-6">
                  <div className="text-2xl font-bold mb-2">CONTENT CREATION</div>
                  <div className="text-xl text-green-600 mb-2">INCLUDED</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Create 100+ pieces per week</li>
                    <li>Multiple formats simultaneously</li>
                    <li>Consistent brand voice</li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-600 pl-6">
                  <div className="text-2xl font-bold mb-2">SALES AGENTS</div>
                  <div className="text-xl text-green-600 mb-2">INCLUDED</div>
                  <ul className="space-y-1 text-black/70">
                    <li>Available 24/7/365 (even at 3am)</li>
                    <li>Handle unlimited conversations</li>
                    <li>Never forget to follow up</li>
                  </ul>
                </div>

                <div className="bg-green-600/10 p-6 border-l-4 border-green-600">
                  <div className="text-3xl font-black">60-80% LESS</div>
                  <div className="text-black/60 mt-2">Unlimited AI agents with superhuman performance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-[90%] mx-auto">
          <h2 className="text-[clamp(2rem,6vw,6rem)] font-black leading-[0.9] mb-20">
            THE AI STACK
            <br />
            <span className="text-white/30">REPLACING ENTIRE</span>
            <br />
            <span className="text-white/30">MARKETING DEPARTMENTS</span>
          </h2>

          <div className="space-y-4">
            {[
              {
                num: '01',
                title: 'THE AD OPTIMIZER',
                result: '40-60% lower cost per lead',
                features: [
                  'Monitors campaigns in real-time',
                  'Tests hundreds of variables simultaneously',
                  'Adjusts bids every 60 seconds',
                  'Predicts conversions before spending',
                ],
              },
              {
                num: '02',
                title: 'THE CONTENT ARMY',
                result: '20-30 pieces per week automatically',
                features: [
                  'Creates all content formats',
                  'Maintains brand voice',
                  'Ensures compliance',
                  'A/B tests everything',
                ],
              },
              {
                num: '03',
                title: 'THE CAMPAIGN ANALYZER',
                result: 'Marketing that improves automatically',
                features: [
                  'Tracks every lead source',
                  'Identifies patterns',
                  'Calculates real-time ROI',
                  'Predicts campaign success',
                ],
              },
              {
                num: '04',
                title: 'THE SALES CLOSER',
                result: '60-80% lead-to-appointment conversion',
                features: [
                  'Responds within 60 seconds',
                  'Natural conversations',
                  'Handles objections intelligently',
                  'Books directly to calendar',
                ],
              },
              {
                num: '05',
                title: 'THE REPORTING SYSTEM',
                result: 'Clear dashboard: money in vs money out',
                features: [
                  'Compiles all agent data',
                  'Translates to business outcomes',
                  'Shows real revenue',
                  'Provides growth recommendations',
                ],
              },
            ].map((agent, index) => (
              <div
                key={index}
                className="group border border-white/10 hover:border-white/30 transition-all duration-500 cursor-pointer"
                onMouseEnter={() => setCursorText('VIEW')}
                onMouseLeave={() => setCursorText('')}
              >
                <div className="grid grid-cols-12 gap-8 p-8 lg:p-12">
                  <div className="col-span-12 lg:col-span-2">
                    <div className="text-6xl font-black text-white/20 group-hover:text-white/40 transition-colors duration-500">
                      {agent.num}
                    </div>
                  </div>

                  <div className="col-span-12 lg:col-span-4">
                    <h3 className="text-3xl lg:text-4xl font-black mb-4">{agent.title}</h3>
                    <div className="text-lg text-white/50 group-hover:text-white/70 transition-colors duration-500">
                      {agent.result}
                    </div>
                  </div>

                  <div className="col-span-12 lg:col-span-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {agent.features.map((feature, idx) => (
                        <div key={idx} className="text-white/60 group-hover:text-white/80 transition-colors duration-500">
                          → {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-[90%] mx-auto">
          <div className="text-center mb-20">
            <p className="text-[clamp(2rem,6vw,6rem)] font-black leading-[0.9]">
              THIS ISN'T THEORY
            </p>
            <p className="text-[clamp(1.5rem,4vw,4rem)] font-black text-white/40 mt-4">
              REAL RESULTS
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Michelle Rodriguez',
                specialty: 'MedSpa',
                location: 'Austin, TX',
                before: '19 appointments',
                after: '58 appointments',
                improvement: '+205%',
              },
              {
                name: 'Dr. James Park',
                specialty: 'Plastic Surgery',
                location: 'Los Angeles, CA',
                before: '12 appointments',
                after: '43 appointments',
                improvement: '+258%',
              },
              {
                name: 'Dr. Sarah Chen',
                specialty: 'Multi-Location Dental',
                location: 'Chicago, IL',
                before: '63 appointments',
                after: '267 appointments',
                improvement: '+324%',
              },
            ].map((study, index) => (
              <div
                key={index}
                className="border border-white/10 p-8 hover:border-white/30 transition-all duration-500"
              >
                <h3 className="text-2xl font-bold mb-2">{study.name}</h3>
                <p className="text-white/60 text-sm mb-2">{study.specialty}</p>
                <p className="text-white/40 text-xs mb-8">{study.location}</p>

                <div className="space-y-4 mb-8">
                  <div>
                    <div className="text-white/40 text-xs mb-1">BEFORE AI</div>
                    <div className="text-xl font-bold text-red-400">{study.before}</div>
                  </div>

                  <div>
                    <div className="text-white/40 text-xs mb-1">AFTER AI</div>
                    <div className="text-xl font-bold text-green-400">{study.after}</div>
                  </div>
                </div>

                <div className="text-4xl font-black text-green-400">{study.improvement}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientCarousel />

      <section className="py-32">
        <div className="max-w-[90%] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-[clamp(2rem,6vw,6rem)] font-black leading-[0.9] mb-8">
              MEET FAISAL
            </h2>
            <p className="text-2xl text-white/60">THE GUY WHO AUTOMATED MEDICAL MARKETING</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <div className="h-[720px] bg-white/5 border border-white/10 overflow-hidden">
                <img
                  src="/WhatsApp Image 2025-10-01 at 14.06.20_6e6c3ced copy.jpg"
                  alt="Faisal - Strategy Guys Founder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="text-7xl font-black text-green-400 mb-2">$3M+</div>
                <p className="text-xl text-white/70">IN AD SPEND MANAGED</p>
              </div>

              <div>
                <div className="text-7xl font-black mb-2">35K+</div>
                <p className="text-xl text-white/70">LEADS GENERATED</p>
              </div>

              <div className="border-l-4 border-white/20 pl-6">
                <p className="text-xl text-white/80 leading-relaxed mb-4">
                  I didn't set out to build the world's first AI-powered marketing agency.
                </p>
                <p className="text-xl text-white/80 leading-relaxed mb-4">
                  I just got tired of watching medical practices waste money on marketing that
                  didn't work.
                </p>
                <p className="text-xl text-white/80 leading-relaxed">
                  Around 2023, I realized: AI wasn't just "helping" with marketing.{' '}
                  <span className="font-bold">AI could DO marketing better than humans.</span>
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 p-8">
                <p className="text-2xl font-bold mb-6">MY PROMISE</p>
                <div className="space-y-3 text-white/70 text-lg">
                  <p>→ Explain everything in plain English</p>
                  <p>→ Build AI that works without your involvement</p>
                  <p>→ Be available when you need me</p>
                  <p>→ Continuously improve your AI operation</p>
                </div>
              </div>

              <p className="text-2xl font-black text-center lg:text-left">
                YOU FOCUS ON MEDICINE.
                <br />
                AI HANDLES MARKETING.
                <br />
                I HANDLE THE AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white text-black">
        <div className="max-w-[90%] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-[clamp(2rem,6vw,6rem)] font-black leading-[0.9] mb-8">
              THE WINDOW
              <br />
              IS CLOSING
            </h2>
            <p className="text-2xl text-black/60 max-w-3xl mx-auto">
              Right now, almost zero medical practices are using full-stack AI automation. You have
              a 12-24 month window to gain an overwhelming advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <div className="border-4 border-red-600 p-8">
              <div className="text-6xl font-black mb-6">01</div>
              <h3 className="text-2xl font-black mb-4">KEEP DOING WHAT YOU'RE DOING</h3>
              <p className="text-black/70 mb-6">
                Keep hiring humans. Keep losing leads. Keep wondering why competitors are crushing
                you.
              </p>
              <p className="text-red-600 font-bold">WHERE YOU'LL BE: Same place. Or worse.</p>
            </div>

            <div className="border-4 border-yellow-600 p-8">
              <div className="text-6xl font-black mb-6">02</div>
              <h3 className="text-2xl font-black mb-4">TRY TO BUILD AI YOURSELF</h3>
              <p className="text-black/70 mb-6">
                Spend 6-12 months learning. Waste $50K-$100K figuring it out. Maybe.
              </p>
              <p className="text-yellow-600 font-bold">WHERE YOU'LL BE: Frustrated and broke.</p>
            </div>

            <div className="border-4 border-green-600 p-8 bg-green-600/5">
              <div className="text-6xl font-black mb-6">03</div>
              <h3 className="text-2xl font-black mb-4">LET US BUILD YOUR AI MACHINE</h3>
              <p className="text-black/70 mb-6">
                AI working within 2 weeks. More appointments within 30 days. Unfair competitive
                advantage.
              </p>
              <p className="text-green-600 font-bold">WHERE YOU'LL BE: Market leader.</p>
            </div>
          </div>

          <div className="bg-black text-white p-12 text-center">
            <h3 className="text-4xl font-black mb-8">BOOK YOUR FREE AI STRATEGY SESSION</h3>
            <p className="text-xl mb-12 text-white/70">15-20 minutes. Zero pressure.</p>

            <a
              href="https://aesthetics.strategyguys.agency/widget/bookings/your-free-ai-strategy-session"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-16 py-6 text-xl font-black hover:bg-white/90 transition-all duration-300 inline-block group"
              onMouseEnter={() => setCursorText('BOOK')}
              onMouseLeave={() => setCursorText('')}
            >
              <span className="inline-block group-hover:scale-105 transition-transform duration-300">
                BOOK NOW
              </span>
              <ArrowRight className="inline w-6 h-6 ml-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>

            <div className="mt-12 flex flex-col lg:flex-row gap-4 justify-center">
              <button className="border border-white/30 px-8 py-4 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-3">
                <Play className="w-5 h-5" />
                <span>How AI Closes a $28K Consultation</span>
              </button>
              <button className="border border-white/30 px-8 py-4 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-3">
                <Play className="w-5 h-5" />
                <span>AI Creating Week's Content in 60 Seconds</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-white/10">
        <div className="max-w-[90%] mx-auto">
          <div className="text-center mb-12">
            <img src="/S-_5_.png1_.webp" alt="Strategy Guys" className="h-12 mx-auto mb-8" />
            <p className="text-white/60 mb-4">
              The World's First AI-Powered Marketing & Sales Agency
            </p>
            <p className="text-white/80">faisal@strategyguys.com</p>
          </div>

          <div className="text-center mb-12">
            <p className="text-[clamp(1.5rem,4vw,4rem)] font-black mb-4">
              THE AI REVOLUTION
              <br />
              IS HERE
            </p>
            <p className="text-2xl text-white/60">Will you lead it or watch from behind?</p>
          </div>

          <div className="text-center text-white/40 text-sm">
            <p>© 2025 Strategy Guys. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
