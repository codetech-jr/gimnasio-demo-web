'use client';

import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Phone, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLeadStore } from '@/store/useLeadStore';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useState } from 'react';

interface FormData {
    name: string;
    phone: string;
    email: string;
}

interface LeadFormProps {
    onClose?: () => void;
}

export default function LeadForm({ onClose }: LeadFormProps) {
    const router = useRouter();
    const setLead = useLeadStore((s) => s.setLead);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        // Simulate a brief processing moment for effect
        await new Promise((r) => setTimeout(r, 800));
        setLead(data);
        router.push('/pass');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full"
        >
            {/* Header */}
            <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-orange-500/30">
                    <span className="text-2xl">🎁</span>
                </div>
                <h2 className="text-xl font-bold text-white">¡Tu Pase VIP te espera!</h2>
                <p className="text-sm text-zinc-400 mt-1">
                    Rellena el formulario y recibe tu acceso de prueba al instante.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <Input
                    id="name"
                    label="Tu nombre completo"
                    placeholder="Ej: María González"
                    icon={<User size={16} />}
                    error={errors.name?.message}
                    {...register('name', {
                        required: 'Tu nombre es obligatorio',
                        minLength: { value: 2, message: 'Mínimo 2 caracteres' },
                    })}
                />

                <Input
                    id="phone"
                    label="WhatsApp (con código de área)"
                    placeholder="Ej: 0414-1234567"
                    type="tel"
                    icon={<Phone size={16} />}
                    error={errors.phone?.message}
                    {...register('phone', {
                        required: 'El teléfono es obligatorio',
                        pattern: {
                            value: /^[0-9\s\-\+\(\)]{7,15}$/,
                            message: 'Ingresa un número válido',
                        },
                    })}
                />

                <Input
                    id="email"
                    label="Correo electrónico"
                    placeholder="Ej: maria@gmail.com"
                    type="email"
                    icon={<Mail size={16} />}
                    error={errors.email?.message}
                    {...register('email', {
                        required: 'El correo es obligatorio',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Ingresa un correo válido',
                        },
                    })}
                />

                <p className="text-xs text-zinc-500 text-center">
                    🔒 Tu información es privada y 100% segura.
                </p>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    glowing
                    disabled={isLoading}
                    className="mt-1"
                >
                    {isLoading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            Generando tu pase...
                        </>
                    ) : (
                        <>
                            Generar mi Pase VIP
                            <ArrowRight size={18} />
                        </>
                    )}
                </Button>
            </form>
        </motion.div>
    );
}
