'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Upload, Hash, Send, CheckCircle, Loader2, FileImage, X } from 'lucide-react';
import Link from 'next/link';
import PaymentTabs from '@/components/PaymentTabs';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function CheckoutPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [reference, setReference] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleFile = (f: File) => {
        if (f.type.startsWith('image/')) {
            setFile(f);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const f = e.dataTransfer.files[0];
        if (f) handleFile(f);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            setError('Por favor sube el capture de tu pago.');
            return;
        }
        if (!reference.trim()) {
            setError('Ingresa el número de referencia.');
            return;
        }
        setError('');
        setIsSubmitting(true);
        await new Promise((r) => setTimeout(r, 1800));
        setIsSubmitting(false);
        setSuccess(true);
    };

    if (success) {
        return (
            <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                    className="max-w-sm w-full text-center"
                >
                    {/* Success icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 14 }}
                        className="w-24 h-24 rounded-full bg-green-500/15 border-2 border-green-500/40 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/20"
                    >
                        <CheckCircle size={44} className="text-green-400" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h2 className="text-2xl font-black text-white mb-3">
                            ¡Inscripción recibida! 🎊
                        </h2>
                        <p className="text-zinc-400 text-base leading-relaxed mb-6">
                            Validaremos tu pago en minutos y te avisaremos por{' '}
                            <strong className="text-green-400">WhatsApp</strong> con la confirmación.
                        </p>

                        <div className="glass-card rounded-2xl p-4 mb-6 text-left">
                            <p className="text-white font-semibold text-sm mb-2">¿Qué sigue?</p>
                            {[
                                '📋 Revisamos tu comprobante en menos de 15 min',
                                '📱 Te escribimos al WhatsApp con tu confirmación',
                                '🏋️ Vienes al gym y ¡empiezas a transformarte!',
                            ].map((step) => (
                                <p key={step} className="text-zinc-400 text-xs py-1.5 border-b border-zinc-800 last:border-0">
                                    {step}
                                </p>
                            ))}
                        </div>

                        <Button
                            variant="secondary"
                            size="lg"
                            fullWidth
                            onClick={() => router.push('/')}
                        >
                            Volver al inicio
                        </Button>
                    </motion.div>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-950">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60 px-4 py-3">
                <div className="max-w-md mx-auto flex items-center gap-3">
                    <Link
                        href="/pass"
                        className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
                    >
                        <ArrowLeft size={16} className="text-zinc-400" />
                    </Link>
                    <h1 className="text-white font-bold text-sm">Finaliza tu Inscripción</h1>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto px-4 pt-6 pb-16">

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mb-6"
                >
                    <h2 className="text-2xl font-black text-white">Elige cómo pagar 💳</h2>
                    <p className="text-zinc-400 text-sm mt-1">
                        Selecciona tu método preferido y sigue las instrucciones.
                    </p>
                </motion.div>

                {/* Payment tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="mb-8"
                >
                    <PaymentTabs />
                </motion.div>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-zinc-800" />
                    <p className="text-zinc-600 text-xs uppercase tracking-wider font-semibold">Comprobante de Pago</p>
                    <div className="flex-1 h-px bg-zinc-800" />
                </div>

                {/* File upload */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mb-4"
                >
                    <label className="text-sm font-medium text-zinc-300 mb-2 block">
                        Sube el capture / screenshot de tu pago
                    </label>

                    {file ? (
                        <div className="rounded-2xl border border-green-500/30 bg-green-500/8 p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center shrink-0">
                                <FileImage size={20} className="text-green-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-semibold truncate">{file.name}</p>
                                <p className="text-zinc-500 text-xs">{(file.size / 1024).toFixed(0)} KB</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFile(null)}
                                className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors shrink-0"
                            >
                                <X size={13} className="text-zinc-400" />
                            </button>
                        </div>
                    ) : (
                        <div
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`
                rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-200
                ${isDragging
                                    ? 'border-orange-500 bg-orange-500/10'
                                    : 'border-zinc-700 bg-zinc-900/40 hover:border-zinc-600 hover:bg-zinc-900/60'
                                }
              `}
                        >
                            <Upload size={24} className={`mx-auto mb-2 ${isDragging ? 'text-orange-400' : 'text-zinc-600'}`} />
                            <p className="text-zinc-400 text-sm font-medium">
                                Toca para subir o arrastra aquí
                            </p>
                            <p className="text-zinc-600 text-xs mt-1">PNG, JPG o WEBP</p>
                        </div>
                    )}

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFile(f);
                        }}
                    />
                </motion.div>

                {/* Reference number */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="mb-6"
                >
                    <Input
                        id="reference"
                        label="Número de referencia (últimos 4–6 dígitos)"
                        placeholder="Ej: 5821"
                        type="text"
                        inputMode="numeric"
                        maxLength={8}
                        icon={<Hash size={16} />}
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                    />
                </motion.div>

                {/* Error */}
                <AnimatePresence>
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="text-red-400 text-sm text-center mb-4 bg-red-500/10 border border-red-500/20 rounded-xl py-3 px-4"
                        >
                            ⚠️ {error}
                        </motion.p>
                    )}
                </AnimatePresence>

                {/* Submit */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    <Button
                        type="submit"
                        variant="primary"
                        size="xl"
                        fullWidth
                        glowing
                        disabled={isSubmitting}
                        className="font-black"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                Enviando pago...
                            </>
                        ) : (
                            <>
                                <Send size={18} />
                                Enviar Pago e Inscribirme
                            </>
                        )}
                    </Button>
                    <p className="text-center text-zinc-600 text-xs mt-3">
                        🔒 Tu información está protegida y 100% segura
                    </p>
                </motion.div>
            </form>
        </main>
    );
}
