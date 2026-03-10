'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useLeadStore } from '@/store/useLeadStore';
import TicketVIP from '@/components/TicketVIP';
import Button from '@/components/ui/Button';

export default function PassPage() {
    const router = useRouter();
    const name = useLeadStore((s) => s.name);

    // Guard: if no name, redirect back to landing
    useEffect(() => {
        if (!name) {
            router.replace('/');
        }
    }, [name, router]);

    if (!name) return null;

    return (
        <main className="min-h-screen bg-zinc-950">
            {/* Background glow */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-orange-500/8 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <header className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60 px-4 py-3">
                <div className="max-w-md mx-auto flex items-center gap-3">
                    <Link
                        href="/"
                        className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
                    >
                        <ArrowLeft size={16} className="text-zinc-400" />
                    </Link>
                    <h1 className="text-white font-bold text-sm">Tu Pase VIP</h1>
                </div>
            </header>

            <div className="max-w-md mx-auto px-4 pt-6 pb-10">
                {/* Celebration header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="text-center mb-6"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 12 }}
                        className="text-5xl mb-3"
                    >
                        🎉
                    </motion.div>
                    <h2 className="text-2xl font-black text-white">
                        ¡Tu pase está listo,{' '}
                        <span className="text-orange-400 capitalize">{name.split(' ')[0]}</span>!
                    </h2>
                    <p className="text-zinc-400 text-sm mt-1.5">
                        Muestra este código en recepción y accede hoy mismo.
                    </p>
                </motion.div>

                {/* Ticket */}
                <TicketVIP />

                {/* Trust indicators */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                    className="flex items-center justify-center gap-4 mt-5 mb-6"
                >
                    {[
                        { emoji: '✅', text: 'Acceso Completo' },
                        { emoji: '🚫', text: 'Sin Costo' },
                        { emoji: '⚡', text: 'Inmediato' },
                    ].map((item) => (
                        <div key={item.text} className="flex items-center gap-1 text-zinc-500 text-xs">
                            <span>{item.emoji}</span>
                            <span>{item.text}</span>
                        </div>
                    ))}
                </motion.div>

                {/* CTA to checkout */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="flex flex-col gap-3"
                >
                    <div className="glass-card rounded-2xl p-4 flex items-start gap-3">
                        <Trophy size={20} className="text-orange-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-white font-semibold text-sm">¿Te enamoraste del gym?</p>
                            <p className="text-zinc-400 text-xs mt-0.5">
                                Si quieres inscribirte formalmente y disfrutar sin límites, da el siguiente paso ahora.
                            </p>
                        </div>
                    </div>

                    <Button
                        variant="primary"
                        size="xl"
                        fullWidth
                        glowing
                        onClick={() => router.push('/checkout')}
                        className="font-black"
                    >
                        💳 ¡Me encantó! Quiero Inscribirme
                        <ChevronRight size={20} />
                    </Button>

                    <Button
                        variant="ghost"
                        size="md"
                        fullWidth
                        onClick={() => router.push('/')}
                    >
                        Volver al inicio
                    </Button>
                </motion.div>
            </div>
        </main>
    );
}
