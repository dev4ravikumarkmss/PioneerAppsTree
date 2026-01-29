import React, { useState, useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  Zap, 
  Code, 
  ArrowRight, 
  Menu, 
  X,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  TreePine,
  BookOpen,
  Users,
  UserCheck,
  ChevronRight,
  Play,
  Code2,
  Cloud,
  BarChart4,
  Database,
} from 'lucide-react';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import { APPS, NAV_LINKS, PRICING_PLANS } from './constants';

const Reveal: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'active' : ''}`}>
      {children}
    </div>
  );
};

const AppBadgeCard: React.FC<{ app: any }> = ({ app }) => {
  const getIconSmall = (name: string) => {
    switch (name) {
      case 'code': return <Code className="w-8 h-8" />;
      case 'user-check': return <UserCheck className="w-8 h-8" />;
      case 'book': return <BookOpen className="w-8 h-8" />;
      case 'users': return <Users className="w-8 h-8" />;
      case 'trending-up': return <TrendingUp className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  const getIconBg = (name: string) => {
    const base = 'pointer-events-none text-black';
    switch (name) {
      case 'code': return <Code className={`w-40 h-40 ${base}`} />;
      case 'user-check': return <UserCheck className={`w-40 h-40 ${base}`} />;
      case 'book': return <BookOpen className={`w-40 h-40 ${base}`} />;
      case 'users': return <Users className={`w-40 h-40 ${base}`} />;
      case 'trending-up': return <TrendingUp className={`w-40 h-40 ${base}`} />;
      default: return <Zap className={`w-40 h-40 ${base}`} />;
    }
  };


  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group no-underline card-pro app-badge"
      role="link"
      aria-label={`Open ${app.title}`}
      data-badge={app.badge}
    >
      {/* Background decorative icon or logo */}
      { (
        <div className="app-bg-icon" aria-hidden>{getIconBg(app.icon)}</div>
      )}

      <div className="relative mb-2 p-2 z-20">
        {/* Glow behind the badge on hover */}
        <div className="absolute inset-0 bg-brand/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
        {/* The Badge Icon Container */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-[2.2rem] border-2 border-brand/30 shadow-xl shadow-brand/10 flex items-center justify-center text-brand transition-all duration-500 relative z-10 icon-wrap" aria-hidden>
          <div className="absolute inset-0 bg-brand/5 opacity-0 transition-opacity duration-500" />
          <div>
            {getIconSmall(app.icon)}
          </div>
        </div>

        <div className="absolute top-0 right-0 px-2.5 py-1 bg-brand text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-30 badge-pro">
          Launch
        </div>
      </div>

      <div className="text-center z-20 mt-2 px-2">
        <h3 className="text-base font-black text-slate-900 tracking-tight group-hover:text-brand transition-colors leading-snug">
          {app.title}
        </h3>
        <p className="text-sm text-slate-500 mt-2 max-w-[88%] mx-auto">{app.description}</p>
        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mt-3 block">
          {app.badge}
        </span>
      </div>
    </a>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id) as HTMLElement | null;
    if (el) {
      const navH = navRef.current?.offsetHeight ?? 76;
      const top = el.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveSection(id);
    }
  };

  // Scrollspy: update activeSection based on scroll position
  useEffect(() => {
    const handler = () => {
      const navH = navRef.current?.offsetHeight ?? 76;
      const sections = ['#home', '#apps', '#pricing', '#contact'];
      let current = sections[0];
      for (const id of sections) {
        const el = document.querySelector(id) as HTMLElement | null;
        if (!el) continue;
        const top = el.getBoundingClientRect().top - navH - 24;
        if (top <= 0) current = id;
      }
      setActiveSection(current);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('resize', handler);
    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('resize', handler);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-brand selection:text-white">
  {/* Top Contact Info Bar (scrolls with page) */}
  <div className="w-full bg-white border-b text-sm">
    <div className="w-full px-6 lg:px-12 py-2 flex items-center justify-between text-slate-700">

      {/* Phone */}
      <div className="flex items-center gap-2 font-medium">
        <PhoneIcon className="w-4 h-4 text-[#0ea5ff]" />
        <span className="text-slate-700">+91 7676002107</span>
      </div>

      {/* Email */}
      <div className="hidden sm:flex items-center gap-2 font-medium">
        <EmailIcon className="w-4 h-4 text-[#0ea5ff]" />
        <span className="text-slate-700">contact@krishnamurthysoftwaresolutions.com</span>
      </div>
    </div>
  </div>

  {/* ================= HEADER ================= */}
<nav ref={navRef} className="sticky top-0 left-0 w-full z-50">

  {/* ===== Main Blue Navbar ===== */}
  <div
    className={`w-full transition-all duration-500 ${
      scrolled ? 'px-4 pt-3' : ''
    }`}
  >
    <div
      className={`w-full flex items-center justify-between px-6 lg:px-12 py-4 bg-[#0ea5ff] transition-all duration-500 ${
        scrolled
          ? 'rounded-3xl shadow-2xl'
          : 'rounded-none'
      }`}
    >

      {/* LEFT — Logo + App Name */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <TreePine className="text-[#0ea5ff] w-5 h-5" />
        </div>

        <span className="text-white text-xl font-bold tracking-wide">
          PioneerAppsTree
        </span>
      </div>


      {/* CENTER LINKS (Home, Apps, Pricing, Contact) */}
      <div className="hidden md:flex items-center gap-4">
        <button onClick={() => scrollTo('#home')} className={`px-4 py-2 rounded-full font-semibold transition-all ${activeSection === '#home' ? 'bg-white text-slate-900 shadow' : 'bg-white/25 text-white hover:bg-white/40'}`}>
          Home
        </button>

        <button onClick={() => scrollTo('#apps')} className={`px-4 py-2 rounded-full font-semibold transition-all ${activeSection === '#apps' ? 'bg-white text-slate-900 shadow' : 'bg-white/25 text-white hover:bg-white/40'}`}>
          Apps
        </button>

        <button onClick={() => scrollTo('#pricing')} className={`px-4 py-2 rounded-full font-semibold transition-all ${activeSection === '#pricing' ? 'bg-white text-slate-900 shadow' : 'bg-white/25 text-white hover:bg-white/40'}`}>
          Pricing
        </button>

        <button onClick={() => scrollTo('#contact')} className={`px-4 py-2 rounded-full font-semibold transition-all ${activeSection === '#contact' ? 'bg-white text-slate-900 shadow' : 'bg-white/25 text-white hover:bg-white/40'}`}>
          Contact
        </button>
      </div>


      {/* MOBILE MENU */}
      <button
        className="md:hidden text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

    </div>
  </div>
</nav>
      {/* Hero Section */}
        {/* ================= HERO SECTION (NEW KMSS STYLE) ================= */}
        <section id="home" className="relative pt-6 pb-12 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

            {/* ============ LEFT CONTENT ============ */}
            <Reveal>
              <div>
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#03a9f4]/10 text-[#03a9f4] font-bold text-xs mb-8">
                  <TreePine className="w-4 h-4" />
                  KMSS Ecosystem — HR • L&D • Collaboration
                </div>

                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
                  Architecting <br />
                  <span className="text-gradient">Professional</span> <br />
                  Excellence.
                </h1>

                <p className="text-lg text-slate-500 mb-10 max-w-lg">
                  The KMSS pro-level infrastructure for visionary teams.
                  Accelerate your roadmap with our refined 5-product digital suite.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <button
                    type="button"
                    onClick={() => scrollTo('#apps')}
                    className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-extrabold text-white shadow-2xl transition transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#03a9f4]/30"
                    aria-label="Explore Ecosystem"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#03a9f4] to-[#7dd3fc] opacity-95 group-hover:opacity-100 transition" />
                    <span className="relative z-10 flex items-center gap-3">
                      Explore Ecosystem
                      <ArrowRight className="w-5 h-5 transition-transform transform group-hover:translate-x-2" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollTo('#contact')}
                    className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold bg-white border border-slate-200 text-slate-900 shadow hover:shadow-lg transition transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#03a9f4]/20"
                    aria-label="Work With Us"
                  >
                    <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-[#03a9f4] to-[#7dd3fc] text-white shadow-inner">
                      <Send size={16} />
                    </span>
                    <span className="relative">Work With Us</span>
                  </button>
                </div>

                <div className="flex gap-8 text-sm font-bold text-slate-400 uppercase">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="text-[#03a9f4]" /> Tier-1 Security
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="text-[#03a9f4]" /> 99.99% Uptime
                  </span>
                </div>
              </div>
            </Reveal>

            {/* ============ RIGHT DASHBOARD ============ */}
            <Reveal delay={200}>
              <div className="relative hidden md:block lg:block">

                <div className="group relative p-8 lg:p-12 rounded-[2.5rem] bg-white/60 backdrop-blur-md border border-slate-100 shadow-2xl transform-gpu transition-transform hover:scale-[1.03] hover:-translate-y-1 card-pro glass-bg">

                      {/* header (window dots) */}
                      <div className="flex gap-2 items-center mb-6">
                        <span className="w-3 h-3 bg-red-400 rounded-full" />
                        <span className="w-3 h-3 bg-yellow-400 rounded-full" />
                        <span className="w-3 h-3 bg-green-400 rounded-full" />
                        {/* <div className="ml-auto text-xs text-slate-400 font-bold">Live Preview</div> */}
                      </div>

                  {/* cards */}
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { icon: Code2, title: 'Full Stack' },
                      { icon: Cloud, title: 'AWS Cloud' },
                      { icon: BarChart4, title: 'Analytics' },
                      { icon: Database, title: 'Enterprise' }
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={i}
                          className="p-6 rounded-3xl bg-white shadow-md hover:shadow-xl border border-slate-50 flex items-start gap-4 card-pro"
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#03a9f4] to-[#7dd3fc] flex items-center justify-center text-white">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-black text-slate-900">{item.title}</p>
                            <p className="text-xs text-slate-400">Professional tools</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* KPI bars */}
                  <div className="mt-6 w-full">
                    <div className="flex items-center justify-between text-xs font-black text-slate-500 mb-2">
                      <span>Adoption</span>
                      <span className="text-slate-700">85%</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full rounded-full bg-gradient-to-r from-[#03a9f4] to-[#7dd3fc] transition-all duration-700" />
                    </div>

                    <div className="flex items-center justify-between text-xs font-black text-slate-500 mt-3 mb-2">
                      <span>Engagement</span>
                      <span className="text-slate-700">75%</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="w-[75%] h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300 transition-all duration-700" />
                    </div>

                    <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
                      <div className="inline-flex items-center gap-2">
                        <CheckCircle2 className="text-[#03a9f4]" />
                        <span className="font-black text-[11px] text-slate-700">SLA 99.99%</span>
                      </div>
                      <div className="inline-flex items-center gap-2">
                        <Play className="text-indigo-400" />
                        <span className="font-black text-[11px] text-slate-700">Product Tours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

      {/* Apps Section */}
      <section id="apps" className="pb-20 bg-slate-50/40 border-y border-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <Reveal>
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6">The Ecosystem.</h2>
              <div className="w-20 h-2 bg-brand mx-auto rounded-full mb-8" />
              <p className="max-w-md mx-auto text-slate-400 text-xs font-black uppercase tracking-[0.25em]">Interconnected high-impact solutions</p>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 max-w-7xl mx-auto">
            {APPS.map((app, idx) => (
              <Reveal key={app.id} delay={idx * 100}>
                <AppBadgeCard app={app} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Pricing Section (Enterprise Style) ================= */}
<section id="pricing" className="relative py-28 bg-gradient-to-b from-white to-slate-50 overflow-hidden">

  {/* soft glow background */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-[#03a9f4]/10 blur-[120px] rounded-full" />
    <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 blur-[120px] rounded-full" />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

    {/* Heading */}
    <Reveal>
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-4">
          Simple Pricing.
        </h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
          Transparent • Flat • No Hidden Fees
        </p>
      </div>
    </Reveal>

    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-10">

      {/* ============ FREE PLAN ============ */}
      <Reveal>
        <div className="group relative p-10 rounded-[2.5rem] bg-white border border-slate-200 shadow-xl hover:-translate-y-2 transition-all flex flex-col">

          <div className="mb-8">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
              Starter
            </p>

            <div className="text-6xl font-black text-slate-900 tracking-tight">
              $0
            </div>
            <p className="text-slate-400 mt-2">Up to 25 users</p>
          </div>

          <ul className="space-y-4 mb-10 flex-grow text-sm font-medium text-slate-600">
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> Core features</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> Email support</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> Ideal for small teams</li>
          </ul>

          <button
            onClick={() => scrollTo('#contact')}
            className="w-full py-4 rounded-2xl font-black bg-slate-900 text-white hover:bg-brand transition-all"
          >
            Get Started Free
          </button>
        </div>
      </Reveal>


      {/* ============ PRO PLAN (Highlighted) ============ */}
      <Reveal delay={150}>
        <div className="group relative p-10 rounded-[2.8rem] 
          bg-gradient-to-br from-[#0f172a] to-[#1e293b]
          text-white
          shadow-2xl
          ring-4 ring-[#03a9f4]/20
          scale-105
          flex flex-col
        ">

          {/* badge */}
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1 rounded-full bg-[#03a9f4] text-white text-[10px] font-black tracking-widest uppercase shadow-lg">
            Most Popular
          </span>

          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">
              Growth
            </p>

            <div className="text-6xl font-black tracking-tight">
              $100
              <span className="text-base font-medium text-white/60"> / month</span>
            </div>

            <p className="text-white/60 mt-2">25 – 100 users</p>
          </div>

          <ul className="space-y-4 mb-10 flex-grow text-sm text-white/80">
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#03a9f4]" /> All starter features</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#03a9f4]" /> Priority support</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-[#03a9f4]" /> Team collaboration tools</li>
          </ul>

          <button
            onClick={() => scrollTo('#contact')}
            className="w-full py-4 rounded-2xl font-black bg-[#03a9f4] text-white hover:scale-105 transition-all shadow-xl"
          >
            Choose Growth
          </button>
        </div>
      </Reveal>


      {/* ============ ENTERPRISE PLAN ============ */}
      <Reveal delay={300}>
        <div className="group relative p-10 rounded-[2.5rem] 
          bg-white/60 backdrop-blur-lg
          border border-slate-200
          shadow-xl
          hover:-translate-y-2
          transition-all
          flex flex-col
        ">

          <div className="mb-8">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
              Enterprise
            </p>

            <div className="text-5xl font-black text-slate-900 tracking-tight">
              Custom
            </div>

            <p className="text-slate-400 mt-2">100+ users</p>
          </div>

          <ul className="space-y-4 mb-10 flex-grow text-sm font-medium text-slate-600">
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> Dedicated manager</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> Custom integrations</li>
            <li className="flex gap-3"><CheckCircle2 size={18} className="text-brand" /> SLA + onboarding</li>
          </ul>

          <button
            onClick={() => scrollTo('#contact')}
            className="w-full py-4 rounded-2xl font-black border-2 border-brand text-brand hover:bg-brand hover:text-white transition-all"
          >
            Contact KMSS Team
          </button>
        </div>
      </Reveal>

    </div>
  </div>
</section>


      {/* Contact Section */}
      <section id="contact" className="py-12 bg-slate-50/40">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-4">Connect.</h2>
              <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Build your next breakthrough with us</p>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <form className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-brand/20 border-2 border-brand/20 space-y-6 transition-all duration-500" onSubmit={(e) => { e.preventDefault(); alert('Inquiry received! Our team will contact you shortly.'); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                  <input type="text" placeholder="ENTER NAME" className="w-full bg-slate-50 border-2 border-brand/10 rounded-2xl px-6 py-5 outline-none focus:border-brand transition-all text-xs font-black tracking-widest uppercase placeholder:text-slate-300 shadow-sm focus:shadow-lg input-pro" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" placeholder="ENTER EMAIL" className="w-full bg-slate-50 border-2 border-brand/10 rounded-2xl px-6 py-5 outline-none focus:border-brand transition-all text-xs font-black tracking-widest uppercase placeholder:text-slate-300 shadow-sm focus:shadow-lg input-pro" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                <textarea rows={5} placeholder="TELL US ABOUT YOUR PROJECT" className="w-full bg-slate-50 border-2 border-brand/10 rounded-2xl px-6 py-5 outline-none focus:border-brand transition-all text-xs font-black tracking-widest uppercase placeholder:text-slate-300 resize-none shadow-sm focus:shadow-lg input-pro" required></textarea>
              </div>
              <button className="w-full py-6 bg-slate-900 hover:bg-brand text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-brand/30 uppercase tracking-[0.2em] text-xs btn-primary">
                Submit Inquiry <Send size={18} />
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20">
                  <TreePine className="text-white w-6 h-6" />
                </div>
                <span className="text-3xl font-black tracking-tighter text-slate-900">PioneerAppsTree</span>
              </div>
              <p className="text-slate-400 text-sm font-bold leading-relaxed mb-10">
                Pioneering digital excellence through a unified ecosystem of high-impact applications. We build for the future.
              </p>
              <div className="flex gap-5">
                {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 hover:text-brand hover:bg-brand/5 transition-all border border-slate-100 group icon-pro">
                    <Icon size={18} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-20 md:gap-32">
              <div className="space-y-8">
                <div className="font-black text-slate-900 uppercase tracking-[0.3em] text-[10px]">Ecosystem</div>
                <ul className="space-y-4">
                  {APPS.map(app => (
                    <li key={app.id}><a href={app.url} target="_blank" rel="noopener noreferrer" className="text-slate-400 text-xs font-bold hover:text-brand transition-colors tracking-wide">{app.title}</a></li>
                  ))}
                </ul>
              </div>
              <div className="space-y-8">
                <div className="font-black text-slate-900 uppercase tracking-[0.3em] text-[10px]">Support</div>
                <ul className="space-y-4 text-slate-400 text-xs font-bold tracking-wide">
                  <li><button onClick={() => scrollTo('#contact')} className="hover:text-brand transition-colors">Documentation</button></li>
                  <li><button onClick={() => scrollTo('#contact')} className="hover:text-brand transition-colors">Privacy Policy</button></li>
                  <li><button onClick={() => scrollTo('#contact')} className="hover:text-brand transition-colors">Help Center</button></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-300 font-black uppercase tracking-[0.4em]">
            <p>© 2024 PioneerAppsTree Studio. All Rights Reserved.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-brand transition-colors">Status</a>
              <a href="#" className="hover:text-brand transition-colors">Terms</a>
              <a href="#" className="hover:text-brand transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
