'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Star, Calendar } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { useLeadStore } from '@/store/useLeadStore';

// Start at 47h 59m 59s
const INITIAL_SECONDS = 47 * 3600 + 59 * 60 + 59;

function pad(n: number) {
    return String(n).padStart(2, '0');
}

export default function TicketVIP() {
    const name = useLeadStore((s) => s.name);
    const phone = useLeadStore((s) => s.phone);
    const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

    const tick = useCallback(() => {
        setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, []);

    useEffect(() => {
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [tick]);

    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;

    // Generate a pseudo-unique pass code
    const passCode = `CFV-${phone.replace(/\D/g, '').slice(-4)}-${Date.now().toString(36).slice(-4).toUpperCase()}`;

    const qrValue = `https://charallavefitness.com/verify?code=${passCode}&name=${encodeURIComponent(name)}`;

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.1 }}
            className="w-full max-w-sm mx-auto"
        >
            {/* === TICKET === */}
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-orange-500/20 border border-orange-500/20">

                {/* Header strip */}
                <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-5 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-orange-100/80 text-xs font-medium uppercase tracking-widest">
                                Pase de Acceso
                            </p>
                            <h2 className="text-white font-black text-xl leading-tight mt-0.5">
                                Charallave Fitness
                            </h2>
                        </div>
                        <div className="flex flex-col items-center">
                            <Dumbbell size={32} className="text-white/90" />
                            <span className="text-white/70 text-[10px] font-bold tracking-widest mt-0.5">VIP</span>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="bg-zinc-900 px-5 py-5">
                    {/* Star badge */}
                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={12} className="fill-orange-400 text-orange-400" />
                            ))}
                        </div>
                        <span className="text-orange-400 text-xs font-semibold uppercase tracking-wider">
                            1 Día VIP Gratis
                        </span>
                    </div>

                    {/* Name */}
                    <div className="mb-4">
                        <p className="text-zinc-500 text-xs uppercase tracking-widest mb-0.5">Titular</p>
                        <p className="text-white font-bold text-xl capitalize">{name || 'Invitado VIP'}</p>
                    </div>

                    {/* Divider with zigzag effect */}
                    <div className="flex items-center gap-3 my-4">
                        <div className="flex-1 border-t border-dashed border-zinc-700" />
                        <div className="w-4 h-4 rounded-full bg-zinc-950" />
                        <div className="flex-1 border-t border-dashed border-zinc-700" />
                    </div>

                    {/* Row: QR + Info */}
                    <div className="flex items-center gap-4">
                        {/* QR */}
                        <div className="bg-white rounded-2xl p-2.5 shadow-lg shrink-0">
                            <QRCodeCanvas
                                value={qrValue}
                                size={90}
                                bgColor="#ffffff"
                                fgColor="#09090b"
                                level="M"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex flex-col gap-2.5 flex-1">
                            <div>
                                <p className="text-zinc-500 text-[10px] uppercase tracking-wider">Acceso</p>
                                <p className="text-white text-sm font-semibold">Zona Completa</p>
                            </div>
                            <div>
                                <p className="text-zinc-500 text-[10px] uppercase tracking-wider">Código</p>
                                <p className="text-orange-400 text-xs font-mono font-bold">{passCode}</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Calendar size={12} className="text-zinc-500" />
                                <p className="text-zinc-400 text-[11px]">Válido hoy</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Countdown footer */}
                <div className="bg-zinc-950 px-5 py-4 border-t border-zinc-800">
                    <p className="text-zinc-500 text-xs text-center mb-2 uppercase tracking-wider">
                        ⏳ Este pase caduca en:
                    </p>
                    <div className="flex items-center justify-center gap-2">
                        {[
                            { value: pad(hours), label: 'Horas' },
                            null,
                            { value: pad(minutes), label: 'Min' },
                            null,
                            { value: pad(seconds), label: 'Seg' },
                        ].map((item, i) =>
                            item === null ? (
                                <span key={i} className="text-red-400 font-black text-2xl countdown-number pb-3">
                                    :
                                </span>
                            ) : (
                                <div key={i} className="flex flex-col items-center">
                                    <div className="bg-zinc-800 rounded-xl px-3 py-2 min-w-[52px] text-center border border-zinc-700">
                                        <span className="text-red-400 font-black text-2xl countdown-number tabular-nums">
                                            {item.value}
                                        </span>
                                    </div>
                                    <span className="text-zinc-600 text-[10px] mt-1 uppercase tracking-wider">
                                        {item.label}
                                    </span>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
