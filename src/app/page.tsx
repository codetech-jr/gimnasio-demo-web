'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dumbbell, X, ChevronRight, Instagram, MessageCircle,
  Snowflake, Car, ShowerHead, Coffee, Wifi,
  MapPin, Clock, Phone, Star, Facebook, Youtube,
  ArrowRight, Flame, Shield
} from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import { useLeadStore } from '@/store/useLeadStore';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

// ─── Inline Hero Form ─────────────────────────────────────────────────────────
interface HeroFormData { name: string; phone: string; }

function HeroForm() {
  const router = useRouter();
  const setLead = useLeadStore((s) => s.setLead);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<HeroFormData>();

  const onSubmit = async (data: HeroFormData) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setLead({ name: data.name, phone: data.phone, email: '' });
    router.push('/pass');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex flex-col gap-3">
          <input
            placeholder="Tu nombre completo"
            className={`w-full rounded-xl bg-white/10 backdrop-blur-sm border px-4 py-3.5 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent ${errors.name ? 'border-red-400' : 'border-white/20'}`}
            {...register('name', { required: true })}
          />
          <input
            placeholder="WhatsApp (Ej: 0414-1234567)"
            type="tel"
            className={`w-full rounded-xl bg-white/10 backdrop-blur-sm border px-4 py-3.5 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent ${errors.phone ? 'border-red-400' : 'border-white/20'}`}
            {...register('phone', { required: true })}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="sm:self-stretch rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-black text-base px-6 py-4 hover:from-orange-400 hover:to-orange-500 transition-all duration-200 shadow-2xl shadow-orange-500/40 disabled:opacity-70 active:scale-[0.97] flex items-center justify-center gap-2 whitespace-nowrap"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>🔥 OBTENER MI PASE VIP GRATIS</>
          )}
        </button>
      </div>
      {(errors.name || errors.phone) && (
        <p className="text-orange-300 text-xs mt-2">⚠ Por favor rellena todos los campos.</p>
      )}
    </form>
  );
}

// ─── FAQ data ──────────────────────────────────────────────────────────────────
const faqItems = [
  {
    question: '📍 ¿Dónde están ubicados?',
    answer: 'C.C. Matalinda, Nivel Feria, Local 3B, Charallave, Miranda. A 3 minutos del semáforo principal de Charallave.',
  },
  {
    question: '⏰ ¿Cuáles son los horarios?',
    answer: 'Lunes a Sábado: 5:30 AM – 10:00 PM · Domingo: 8:00 AM – 2:00 PM. El turno de madrugada es ideal para quienes trabajan en el día.',
  },
  {
    question: '💰 ¿Cuánto cuesta la membresía?',
    answer: 'Tenemos planes accesibles en Bs. y $USD. Mensual, Trimestral y Anual. Aceptamos Pago Móvil, Zelle y efectivo. Obtén tu cotización al inscribirte.',
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  { name: 'Andreína R.', text: 'Vine con el pase gratis y me quedé. ¡El ambiente es increíble y los instructores son los mejores!', avatar: '👩🏻' },
  { name: 'Carlos M.', text: 'El pase VIP me convenció al instante. Bajé 8 kilos en 2 meses. 100% recomendado.', avatar: '👨🏽' },
  { name: 'Valentina G.', text: 'El AC funcionando todo el tiempo es un gran punto. Las clases de bailoterapia son espectaculares.', avatar: '👩🏽‍🦱' },
];

// ─── Amenities ─────────────────────────────────────────────────────────────────
const amenities = [
  { icon: Snowflake, label: 'Full Aire\nAcondicionado', color: 'text-blue-400' },
  { icon: Car, label: 'Estacionamiento\nPrivado', color: 'text-green-400' },
  { icon: ShowerHead, label: 'Vestuarios\ny Lockers', color: 'text-cyan-400' },
  { icon: Coffee, label: 'Protein Bar', color: 'text-yellow-400' },
  { icon: Wifi, label: 'Wifi\npara Socios', color: 'text-purple-400' },
];

// ─── Coaches ───────────────────────────────────────────────────────────────────
const coaches = [
  { name: 'Carlos Mendoza', specialty: 'Hipertrofia & Fuerza', exp: '8 años', image: '/coach_carlos.png', cert: 'NSCA-CPT' },
  { name: 'Ana Rodríguez', specialty: 'Funcional & Cardio', exp: '6 años', image: '/coach_ana.png', cert: 'ACE Certified' },
  {
    name: 'Miguel Torres', specialty: 'Crossfit & HIIT', exp: '10 años', image: null,
    initials: 'MT', gradient: 'from-orange-600 to-red-700'
  },
];

// ─── Equipment cards ───────────────────────────────────────────────────────────
const equipmentCards = [
  { image: '/gym_weights_zone.png', label: 'Zona de Peso Libre', desc: 'Mancuernas hasta 50kg · Racks completos', span: 'md:col-span-2 md:row-span-2', h: 'h-64 md:h-full' },
  { image: '/gym_cardio_zone.png', label: 'Cardio con Aire Acondicionado', desc: 'Caminadoras · Elípticas · Bicicletas', span: '', h: 'h-48' },
  { image: '/gym_group_class.png', label: 'Sala de Clases Grupales', desc: 'Bailoterapia · Step · Box', span: '', h: 'h-48' },
];


// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-zinc-950">

      {/* ═══════════════════════════════════════════════════════════════════════
          [1] HERO SECTION
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background photo */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/gym_hero_bg.png"
            alt="Charallave Fitness — entrena en el mejor ambiente"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Overlay 70% */}
          <div className="absolute inset-0 bg-zinc-950/70" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />
          {/* Subtle orange glow top-left */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* ── Sticky Navbar ── */}
        <header className="sticky top-0 z-40 bg-zinc-950/60 backdrop-blur-lg border-b border-white/5 px-4 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Dumbbell size={18} className="text-white" />
              </div>
              <div>
                <p className="text-white font-black text-sm leading-tight">Charallave Fitness</p>
                <p className="text-orange-400 text-[10px] font-bold uppercase tracking-widest leading-tight">VIP</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <a href="#instalaciones" className="hover:text-white transition-colors">Instalaciones</a>
              <a href="#entrenadores" className="hover:text-white transition-colors">Entrenadores</a>
              <a href="#ubicacion" className="hover:text-white transition-colors">Ubicación</a>
            </nav>
            <div className="flex items-center gap-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram size={15} className="text-pink-400" />
              </a>
              <a href="https://wa.me/584125678901" target="_blank" rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <MessageCircle size={15} className="text-green-400" />
              </a>
              <button onClick={() => setModalOpen(true)}
                className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">
                Pase Gratis
              </button>
            </div>
          </div>
        </header>

        {/* ── Hero Content ── */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-20 text-center max-w-3xl mx-auto w-full">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 rounded-full px-4 py-1.5 mb-6"
          >
            <Flame size={13} className="text-orange-400" />
            <span className="text-orange-300 text-xs font-bold uppercase tracking-wider">Sin matrícula de inscripción · Tiempo limitado</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.1] mb-4"
          >
            Entrena en el{' '}
            <span className="shimmer-text">mejor ambiente</span>
            <br />de Charallave.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-zinc-300 text-base sm:text-lg mb-8 max-w-xl"
          >
            Sin compromiso. Sin tarjeta de crédito. Solo ven, entrena y decide.
            Más de <strong className="text-white">500 miembros</strong> ya confían en nosotros.
          </motion.p>

          {/* Hero Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full"
          >
            <HeroForm />
            <p className="text-zinc-500 text-xs mt-3">🔒 Tu información es privada · Solo te contactaremos por WhatsApp</p>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center justify-center gap-6 mt-8"
          >
            {[
              { num: '+500', label: 'Miembros' },
              { num: '16h', label: 'Abiertos' },
              { num: '4.9★', label: 'Rating' },
            ].map(s => (
              <div key={s.num} className="text-center">
                <p className="text-white font-black text-xl">{s.num}</p>
                <p className="text-zinc-500 text-xs">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 bg-orange-400 rounded-full" />
          </motion.div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [2] INSTALACIONES — Bento Grid
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="instalaciones" className="px-4 py-20 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Nuestras Instalaciones</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Equipamiento de Primera Nivel</h2>
          <p className="text-zinc-400 mt-2 text-sm">Infraestructura profesional para que logres tus metas más rápido.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:h-[520px]">
          {equipmentCards.map((card, i) => (
            <div
              key={i}
              className={`group relative rounded-3xl overflow-hidden ${card.span} ${card.h} cursor-pointer`}
            >
              <Image
                src={card.image}
                alt={card.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Base overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent" />
              {/* Hover orange border glow */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-orange-500 transition-all duration-300 group-hover:shadow-[inset_0_0_20px_rgba(249,115,22,0.15)]" />
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-black text-lg leading-tight">{card.label}</h3>
                <p className="text-zinc-400 text-xs mt-1">{card.desc}</p>
              </div>
              {/* Orange top-left corner accent on hover */}
              <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [3] AMENITIES BAR
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-6">
            {amenities.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.label} className="flex flex-col items-center gap-2.5 text-center group">
                  <div className={`w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-zinc-700 group-hover:border-orange-500/40 transition-colors duration-200`}>
                    <Icon size={22} className={a.color} strokeWidth={1.5} />
                  </div>
                  <p className="text-zinc-300 text-xs font-medium leading-tight whitespace-pre-line">{a.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [4] ENTRENADORES
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="entrenadores" className="px-4 py-20 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Head Coaches</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Tu meta es nuestra meta</h2>
          <p className="text-zinc-400 mt-2 text-sm">Entrenadores certificados, comprometidos con tu transformación.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {coaches.map((coach) => (
            <div key={coach.name}
              className="glass-card rounded-3xl overflow-hidden border border-zinc-800 hover:border-orange-500/30 transition-all duration-300 group"
            >
              {/* Avatar */}
              <div className="relative h-56 overflow-hidden bg-zinc-800">
                {coach.image ? (
                  <Image src={coach.image} alt={coach.name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${(coach as { gradient?: string }).gradient || 'from-zinc-700 to-zinc-800'} flex items-center justify-center`}>
                    <span className="text-white font-black text-5xl opacity-60">{(coach as { initials?: string }).initials}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                {/* Cert badge */}
                <div className="absolute top-3 right-3 bg-orange-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                  {coach.cert || 'CrossFit L2'}
                </div>
              </div>
              {/* Info */}
              <div className="p-5">
                <h3 className="text-white font-black text-base">{coach.name}</h3>
                <p className="text-orange-400 text-sm font-semibold mt-0.5">{coach.specialty}</p>
                <p className="text-zinc-500 text-xs mt-2 flex items-center gap-1">
                  <Shield size={11} /> {coach.exp} de experiencia
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [5] TESTIMONIOS
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="px-4 py-16 bg-zinc-900/40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Testimonios Reales</p>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Lo que dicen nuestros miembros</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#18181b] rounded-2xl p-5 border border-zinc-800 hover:border-zinc-700 transition-colors">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-2.5 border-t border-zinc-800 pt-3">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold">{t.name}</p>
                    <p className="text-zinc-600 text-[10px]">Miembro verificado</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [6] PREGUNTAS FRECUENTES
      ═══════════════════════════════════════════════════════════════════════ */}
      <section className="px-4 py-16 max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white">Preguntas frecuentes</h2>
        </div>
        <Accordion items={faqItems} />
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [7] UBICACIÓN — Split View
      ═══════════════════════════════════════════════════════════════════════ */}
      <section id="ubicacion" className="px-4 py-20 bg-zinc-900/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">¿Cómo llegar?</p>
            <h2 className="text-3xl font-black text-white">Entrena cerca de ti</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Left: Address + Hours */}
            <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-7 flex flex-col gap-6">
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Dirección</p>
                    <p className="text-zinc-400 text-sm mt-0.5 leading-relaxed">
                      C.C. Matalinda, Nivel Feria, Local 3B<br />
                      Charallave, Estado Miranda
                    </p>
                    <p className="text-zinc-600 text-xs mt-1">📌 Frente a la parada del metro-bus · Edificio reconocible por el letrero naranja</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm mb-2">Horarios</p>
                    <div className="space-y-1">
                      {[
                        { day: 'Lun – Vie', hours: '5:30 AM – 10:00 PM' },
                        { day: 'Sábado', hours: '6:00 AM – 8:00 PM' },
                        { day: 'Domingo', hours: '8:00 AM – 2:00 PM' },
                      ].map(h => (
                        <div key={h.day} className="flex items-center justify-between text-xs">
                          <span className="text-zinc-400">{h.day}</span>
                          <span className="text-white font-semibold">{h.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Contacto</p>
                    <a href="https://wa.me/584125678901" className="text-orange-400 text-sm font-semibold hover:text-orange-300 transition-colors">
                      0412-5678901 (WhatsApp)
                    </a>
                  </div>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setModalOpen(true)}
                className="mt-auto"
              >
                🎟️ Reclamar mi Pase Gratis
                <ArrowRight size={16} />
              </Button>
            </div>

            {/* Right: Map placeholder (styled) */}
            <div className="relative rounded-3xl overflow-hidden min-h-64 bg-zinc-800 border border-zinc-700">
              {/* Stylized map look */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900">
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }}
                />
                {/* Roads */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-600/80" />
                <div className="absolute top-0 bottom-0 left-1/3 w-0.5 bg-zinc-600/80" />
                <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-zinc-600/60" />
                <div className="absolute top-0 bottom-0 left-2/3 w-0.5 bg-zinc-600/60" />
                {/* Blocks */}
                {[
                  'top-[15%] left-[35%] w-[20%] h-[18%]',
                  'top-[15%] left-[68%] w-[22%] h-[14%]',
                  'top-[55%] left-[35%] w-[22%] h-[28%]',
                  'top-[55%] left-[68%] w-[20%] h-[20%]',
                  'top-[10%] left-[5%] w-[20%] h-[22%]',
                  'top-[55%] left-[5%] w-[22%] h-[28%]',
                ].map((cls, i) => (
                  <div key={i} className={`absolute rounded-sm bg-zinc-700/70 ${cls}`} />
                ))}
              </div>
              {/* Pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 border-4 border-white shadow-2xl shadow-orange-500/50 flex items-center justify-center">
                  <Dumbbell size={20} className="text-white" />
                </div>
                <div className="bg-zinc-950 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl mt-2 shadow-lg border border-zinc-700 whitespace-nowrap">
                  📍 Charallave Fitness VIP
                </div>
              </div>
              {/* Label */}
              <div className="absolute bottom-4 left-4 text-zinc-600 text-xs">
                C.C. Matalinda · Charallave
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════════════════
          [8] FOOTER
      ═══════════════════════════════════════════════════════════════════════ */}
      <footer className="bg-zinc-950 border-t border-zinc-800 px-4 pt-12 pb-28 sm:pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Dumbbell size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-black text-sm">Charallave Fitness</p>
                  <p className="text-orange-400 text-[10px] font-bold uppercase tracking-widest">VIP</p>
                </div>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed">
                El mejor gimnasio de Charallave. Transformamos cuerpos y vidas desde 2019.
              </p>
              {/* Social */}
              <div className="flex gap-3 mt-4">
                {[
                  { icon: Instagram, color: 'text-pink-400', href: '#' },
                  { icon: Facebook, color: 'text-blue-400', href: '#' },
                  { icon: Youtube, color: 'text-red-400', href: '#' },
                  { icon: MessageCircle, color: 'text-green-400', href: 'https://wa.me/584125678901' },
                ].map(({ icon: Icon, color, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noreferrer"
                    className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors border border-zinc-700 hover:border-zinc-600">
                    <Icon size={16} className={color} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-white font-bold text-sm mb-4">Información</p>
              <div className="flex flex-col gap-2.5">
                {['Normas del Gimnasio', 'Planes y Precios', 'Clases Grupales', 'Head Coaches', 'Ubicación'].map(l => (
                  <a key={l} href="#" className="text-zinc-500 text-sm hover:text-orange-400 transition-colors">{l}</a>
                ))}
              </div>
            </div>

            {/* CTA box */}
            <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 rounded-2xl border border-orange-500/20 p-5">
              <p className="text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">¡Oferta especial!</p>
              <p className="text-white font-black text-base mb-1">Sin matrícula hoy</p>
              <p className="text-zinc-400 text-xs mb-4">Reclama tu pase gratis y conoce nuestros planes directamente en el gym.</p>
              <Button variant="primary" size="md" fullWidth onClick={() => setModalOpen(true)}>
                Generar Pase Gratis
              </Button>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-zinc-600 text-xs">© 2026 Charallave Fitness VIP. Todos los derechos reservados.</p>
            <div className="flex gap-4 text-zinc-600 text-xs">
              <a href="#" className="hover:text-zinc-400">Política de Privacidad</a>
              <a href="#" className="hover:text-zinc-400">Normas</a>
              <a href="#" className="hover:text-zinc-400">Precios</a>
            </div>
          </div>
        </div>
      </footer>


      {/* ═══════════════════════════════════════════════════════════════════════
          STICKY MOBILE CTA (only shows on scroll on mobile)
      ═══════════════════════════════════════════════════════════════════════ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent pt-4 pb-5 px-4">
        <motion.button
          onClick={() => setModalOpen(true)}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-black text-base py-4 flex items-center justify-center gap-2 shadow-2xl shadow-orange-500/40 glow-btn"
        >
          🎟️ Reclamar Pase Gratis
          <ChevronRight size={18} />
        </motion.button>
      </div>


      {/* ═══════════════════════════════════════════════════════════════════════
          LEAD FORM MODAL (for non-hero CTAs)
      ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950 rounded-t-3xl border-t border-zinc-800 px-5 pt-6 pb-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="w-10 h-1 rounded-full bg-zinc-700 mx-auto mb-6" />
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
              >
                <X size={16} />
              </button>
              <LeadForm onClose={() => setModalOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
