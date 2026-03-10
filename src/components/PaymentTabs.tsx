'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Smartphone, DollarSign, Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';

// ──────────────────────────────────────────
// Copy button with visual feedback
// ──────────────────────────────────────────
function CopyButton({ value, label }: { value: string; label: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
        } catch {
            // Fallback for older browsers
            const el = document.createElement('textarea');
            el.value = value;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
                copied
                    ? 'bg-green-500/15 text-green-400 border border-green-500/30'
                    : 'bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700 hover:text-white active:scale-95'
            )}
        >
            <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                    <motion.span
                        key="check"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-1.5"
                    >
                        <Check size={13} className="text-green-400" />
                        ¡Copiado!
                    </motion.span>
                ) : (
                    <motion.span
                        key="copy"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-1.5"
                    >
                        <Copy size={13} />
                        {label}
                    </motion.span>
                )}
            </AnimatePresence>
        </button>
    );
}

// ──────────────────────────────────────────
// Info row with copy button
// ──────────────────────────────────────────
function InfoRow({
    label,
    value,
    copyLabel,
}: {
    label: string;
    value: string;
    copyLabel?: string;
}) {
    return (
        <div className="flex items-center justify-between gap-2 py-3 border-b border-zinc-800 last:border-0">
            <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-0.5">{label}</p>
                <p className="text-white font-semibold text-sm truncate">{value}</p>
            </div>
            {copyLabel && <CopyButton value={value} label={copyLabel} />}
        </div>
    );
}

// ──────────────────────────────────────────
// Tabs
// ──────────────────────────────────────────
const tabs = [
    { id: 'pago-movil', label: 'Pago Móvil', icon: Smartphone },
    { id: 'zelle', label: 'Zelle', icon: DollarSign },
    { id: 'efectivo', label: 'Efectivo', icon: Banknote },
];

function PagoMovilTab() {
    return (
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-950 to-zinc-900 px-4 py-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                    <Smartphone size={16} className="text-blue-400" />
                    <p className="text-sm font-bold text-white">Datos para Pago Móvil</p>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">Copia cada dato con cuidado 👆</p>
            </div>
            <div className="px-4">
                <InfoRow label="Banco" value="Banco de Venezuela (BDV)" copyLabel="Copiar Banco" />
                <InfoRow label="Teléfono" value="0412-5678901" copyLabel="Copiar Teléfono" />
                <InfoRow label="RIF / C.I." value="V-18.345.678" copyLabel="Copiar RIF" />
                <InfoRow label="Titular" value="Juan C. Pérez Gómez" />
            </div>
        </div>
    );
}

function ZelleTab() {
    return (
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-950 to-zinc-900 px-4 py-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-purple-400" />
                    <p className="text-sm font-bold text-white">Pagos por Zelle</p>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">Transferencias en dólares</p>
            </div>
            <div className="px-4">
                <InfoRow label="Correo Zelle" value="pagos@charallavefitness.com" copyLabel="Copiar Correo" />
                <InfoRow label="Titular" value="Charallave Fitness VIP LLC" />
                <InfoRow label="País" value="Estados Unidos 🇺🇸" />
            </div>
            <div className="px-4 pb-4 pt-2">
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-3">
                    <p className="text-yellow-400 text-xs font-medium">
                        ⚠️ Especifica en el memo: tu nombre + "Inscripción Gym"
                    </p>
                </div>
            </div>
        </div>
    );
}

function EfectivoTab() {
    return (
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
            <div className="bg-gradient-to-r from-green-950 to-zinc-900 px-4 py-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                    <Banknote size={16} className="text-green-400" />
                    <p className="text-sm font-bold text-white">Pago en Efectivo</p>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">Bolívares o dólares en recepción</p>
            </div>
            <div className="px-4 py-4 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-orange-400 text-sm font-bold">1</span>
                    </div>
                    <p className="text-zinc-300 text-sm">Preséntate en nuestra recepción con tu Pase VIP (puedes mostrar la pantalla).</p>
                </div>
                <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-orange-400 text-sm font-bold">2</span>
                    </div>
                    <p className="text-zinc-300 text-sm">Nuestro equipo te recibirá y procesará tu inscripción de inmediato.</p>
                </div>
                <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-orange-400 text-sm font-bold">3</span>
                    </div>
                    <p className="text-zinc-300 text-sm">Aceptamos: Bolívares, Dólares en efectivo y todas las monedas extranjeras.</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3">
                    <p className="text-green-400 text-xs font-semibold">
                        📍 Horario: Lun–Sáb de 6:00 AM a 10:00 PM · Dom 8:00 AM a 2:00 PM
                    </p>
                </div>
            </div>
        </div>
    );
}

// ──────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────
export default function PaymentTabs() {
    const [activeTab, setActiveTab] = useState('pago-movil');

    const TabContent = () => {
        switch (activeTab) {
            case 'pago-movil': return <PagoMovilTab />;
            case 'zelle': return <ZelleTab />;
            case 'efectivo': return <EfectivoTab />;
            default: return null;
        }
    };

    return (
        <div className="w-full">
            {/* Tab switcher */}
            <div className="flex bg-zinc-900 rounded-2xl p-1 gap-1 mb-4 border border-zinc-800">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                'flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200',
                                isActive
                                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                            )}
                        >
                            <Icon size={13} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                    <TabContent />
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
