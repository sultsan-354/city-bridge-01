'use client';

import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox } from '@react-three/drei';
import CountUp from 'react-countup';
import { motion, useScroll, useSpring } from 'framer-motion';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import {
  ArrowUp,
  Building2,
  Clock3,
  Hammer,
  HardHat,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench
} from 'lucide-react';
import { navLinks, portfolio, services } from '@/data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const serviceIcons = [Hammer, Building2, Landmark, Wrench, Sparkles, ShieldCheck, HardHat, Clock3];

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} className="h-[460px] w-full">
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 2, 2]} intensity={1.2} color="#f7e0a4" />
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <RoundedBox args={[1.6, 3.4, 1.2]} radius={0.06} smoothness={5} position={[-1.8, -0.2, 0]}>
          <meshStandardMaterial color="#1b365d" metalness={0.7} roughness={0.3} />
        </RoundedBox>
      </Float>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
        <RoundedBox args={[1.3, 2.6, 1.2]} radius={0.05} smoothness={5} position={[0, 0, 0]}>
          <meshStandardMaterial color="#d4af37" metalness={0.55} roughness={0.25} />
        </RoundedBox>
      </Float>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
        <RoundedBox args={[1.6, 3.8, 1.2]} radius={0.06} smoothness={5} position={[1.8, -0.2, 0]}>
          <meshStandardMaterial color="#2e4d74" metalness={0.68} roughness={0.28} />
        </RoundedBox>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  );
}

export function SitePage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const filteredProjects = useMemo(
    () => (activeFilter === 'All' ? portfolio : portfolio.filter((item) => item.type === activeFilter)),
    [activeFilter]
  );

  return (
    <main className="relative overflow-x-hidden">
      <motion.div className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-accent to-yellow-200" style={{ scaleX }} />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061126cc] backdrop-blur-xl">
        <div className="section-shell flex h-20 items-center justify-between">
          <a href="#home" className="text-lg font-semibold tracking-wide">City Bridge Contracting LLC</a>
          <nav className="hidden gap-7 text-sm text-white/85 md:flex">
            {navLinks.map(([href, label]) => (
              <a key={href} href={`#${href}`} className="transition hover:text-accent">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full border border-accent/40 px-4 py-2 text-sm font-medium text-accent">Consultation</a>
        </div>
      </header>

      <section id="home" className="relative min-h-screen pt-16">
        <div className="section-shell grid items-center gap-12 py-16 lg:grid-cols-2">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">جسر المدينة للمقاولات • Dubai, UAE</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">Building Dubai with Strength, Precision, and Trust Since 2004</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">City Bridge Contracting LLC delivers corporate-grade construction, MEP, and infrastructure execution for ambitious developments across Dubai.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-full bg-accent px-7 py-3 font-medium text-navy transition hover:shadow-glow">Request a Consultation</a>
              <a href="#projects" className="rounded-full border border-white/30 px-7 py-3 font-medium hover:border-accent hover:text-accent">View Projects</a>
            </div>
          </motion.div>
          <div className="relative">
            <HeroScene />
            <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 4, repeat: Infinity }} className="glass absolute left-0 top-10 rounded-2xl p-4 shadow-card">
              <p className="text-xs text-white/70">Completed Projects</p>
              <p className="text-2xl font-semibold">100+</p>
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }} className="glass absolute bottom-8 right-0 rounded-2xl p-4 shadow-card">
              <p className="text-xs text-white/70">Years of Delivery</p>
              <p className="text-2xl font-semibold">20+</p>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionTitle id="about" eyebrow="About" title="Built on performance, trusted for execution." />
      <section className="section-shell grid gap-6 pb-20 md:grid-cols-3">
        {[
          ['2004', 'Company established in Dubai'],
          ['MEP + Civil', 'Integrated construction capabilities'],
          ['DEWA Scope', 'Public listings reference electrical classification']
        ].map(([year, detail]) => (
          <motion.article key={year} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass rounded-2xl p-6 shadow-card">
            <p className="gold-gradient text-2xl font-semibold">{year}</p>
            <p className="mt-2 text-white/70">{detail}</p>
          </motion.article>
        ))}
      </section>

      <SectionTitle id="services" eyebrow="Services" title="Comprehensive contracting and engineering services." />
      <section className="section-shell grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, idx) => {
          const Icon = serviceIcons[idx];
          return (
            <motion.div key={service} whileHover={{ y: -6, rotateX: 4 }} className="group glass rounded-2xl p-6 shadow-card transition">
              <Icon className="mb-4 text-accent" />
              <h3 className="font-semibold">{service}</h3>
              <p className="mt-3 text-sm text-white/65">High-standard delivery tailored to Dubai project requirements and compliance frameworks.</p>
              <div className="mt-4 h-1 w-8 rounded-full bg-accent/80 transition-all group-hover:w-14" />
            </motion.div>
          );
        })}
      </section>

      <SectionTitle id="why" eyebrow="Why Choose Us" title="A partner engineered for certainty." />
      <section className="section-shell grid gap-4 pb-20 md:grid-cols-2">
        {['Established experience', 'Skilled team', 'Quality workmanship', 'Timely project delivery', 'Safety-focused execution', 'Client-first approach', 'Dubai market understanding'].map((point) => (
          <motion.div key={point} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass flex items-center gap-3 rounded-xl p-5">
            <ShieldCheck className="text-accent" size={18} />
            <span>{point}</span>
          </motion.div>
        ))}
      </section>

      <SectionTitle id="projects" eyebrow="Projects" title="Portfolio highlights across sectors." />
      <section className="section-shell pb-20">
        <div className="mb-8 flex flex-wrap gap-3">
          {['All', 'Residential', 'Commercial', 'MEP / Infrastructure', 'Renovation'].map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)} className={`rounded-full border px-4 py-2 text-sm transition ${activeFilter === cat ? 'border-accent bg-accent/20 text-accent' : 'border-white/20 hover:border-accent/60'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <motion.article key={project.title} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-2xl border border-white/10 shadow-card">
              <Image src={project.image} alt={project.title} width={1200} height={800} className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">{project.type}</p>
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-sm text-white/75">{project.location} • {project.scope}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-shell pb-20">
        <div className="grid gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-panel to-[#09162f] p-8 md:grid-cols-4">
          {[{ label: 'Since', value: 2004 }, { label: 'Completed Projects', value: 100 }, { label: 'Years of Experience', value: 20 }, { label: 'Market Position', value: 1 }].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-semibold text-accent">
                {stat.label === 'Market Position' ? 'Trusted' : <CountUp end={stat.value} duration={2} />}+
              </p>
              <p className="mt-2 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionTitle id="process" eyebrow="Process" title="Disciplined project lifecycle." />
      <section className="section-shell pb-20">
        <div className="relative space-y-5 before:absolute before:left-3 before:top-4 before:h-[88%] before:w-px before:bg-accent/50 md:before:left-1/2">
          {['Consultation', 'Planning', 'Design Coordination', 'Execution', 'Quality Control', 'Handover'].map((step, idx) => (
            <motion.div key={step} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass relative ml-10 rounded-xl p-5 md:ml-0 md:w-[46%] md:odd:mr-auto md:even:ml-auto">
              <span className="absolute -left-9 top-5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-navy md:left-auto md:right-[-3.35rem] md:even:left-[-3.35rem] md:even:right-auto">{idx + 1}</span>
              <h3 className="font-semibold">{step}</h3>
              <p className="text-sm text-white/65">Clear governance, measurable milestones, and transparent communication through every phase.</p>
            </motion.div>
          ))}
        </div>
      </section>

      <SectionTitle id="testimonials" eyebrow="Testimonials" title="What clients value most." />
      <section className="section-shell grid gap-5 pb-20 md:grid-cols-3">
        {[
          ['Development Director, Dubai', 'City Bridge delivered with impressive schedule control and quality assurance from kickoff to handover.'],
          ['Facilities Lead, UAE Group', 'Their MEP coordination and site discipline made a complex project run smoothly with minimal disruptions.'],
          ['Private Client, Villa Project', 'Professional team, responsive communication, and execution exactly aligned with the approved plan.']
        ].map(([person, quote]) => (
          <motion.figure key={person} whileHover={{ y: -5 }} className="glass rounded-2xl p-6 shadow-card">
            <blockquote className="text-white/80">“{quote}”</blockquote>
            <figcaption className="mt-5 text-sm text-accent">{person}</figcaption>
          </motion.figure>
        ))}
      </section>

      <SectionTitle id="contact" eyebrow="Contact" title="Discuss your next project in Dubai." />
      <section className="section-shell grid gap-6 pb-24 lg:grid-cols-2">
        <form className="glass space-y-4 rounded-2xl p-6">
          {['Name', 'Company', 'Phone', 'Email', 'Service Required'].map((field) => (
            <input key={field} placeholder={field} className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 outline-none transition focus:border-accent" />
          ))}
          <textarea placeholder="Message" rows={5} className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 outline-none transition focus:border-accent" />
          <button className="rounded-full bg-accent px-6 py-3 font-medium text-navy">Send Inquiry</button>
        </form>
        <div className="space-y-4">
          <div className="glass rounded-2xl p-6">
            <p className="text-accent">Head Office</p>
            <p className="mt-2 flex items-center gap-2 text-white/80"><MapPin size={16} /> Dubai, United Arab Emirates</p>
            <p className="mt-2 flex items-center gap-2 text-white/80"><Phone size={16} /> +971 XX XXX XXXX</p>
            <p className="mt-2 flex items-center gap-2 text-white/80"><Mail size={16} /> info@citybridgecontracting.ae</p>
          </div>
          <div className="glass flex h-56 items-center justify-center rounded-2xl text-white/60">Map Placeholder</div>
          <a href="#" className="inline-flex items-center rounded-full bg-[#25D366] px-5 py-3 font-semibold text-black">WhatsApp Quick Contact</a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/20 py-10">
        <div className="section-shell grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">City Bridge Contracting LLC</p>
            <p className="mt-2 text-sm text-white/70">Premium construction and MEP delivery partner in Dubai, UAE.</p>
          </div>
          <FooterList title="Quick Links" items={navLinks.map(([, label]) => label)} />
          <FooterList title="Services" items={services.slice(0, 5)} />
          <FooterList title="Contact" items={['Dubai, UAE', '+971 XX XXX XXXX', 'info@citybridgecontracting.ae']} />
        </div>
        <p className="section-shell mt-8 text-sm text-white/50">© {new Date().getFullYear()} City Bridge Contracting LLC. All rights reserved.</p>
      </footer>

      <a href="#home" className="fixed bottom-6 right-6 rounded-full border border-accent/50 bg-panel/90 p-3 text-accent shadow-glow">
        <ArrowUp size={18} />
      </a>
    </main>
  );
}

function SectionTitle({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <section id={id} className="section-shell pb-7 pt-8">
      <p className="text-sm uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{title}</h2>
    </section>
  );
}

function FooterList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-white/70">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
