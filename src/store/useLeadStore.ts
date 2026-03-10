import { create } from 'zustand';

interface LeadState {
  name: string;
  phone: string;
  email: string;
  setName: (name: string) => void;
  setPhone: (phone: string) => void;
  setEmail: (email: string) => void;
  setLead: (data: { name: string; phone: string; email: string }) => void;
  reset: () => void;
}

export const useLeadStore = create<LeadState>((set) => ({
  name: '',
  phone: '',
  email: '',
  setName: (name) => set({ name }),
  setPhone: (phone) => set({ phone }),
  setEmail: (email) => set({ email }),
  setLead: ({ name, phone, email }) => set({ name, phone, email }),
  reset: () => set({ name: '', phone: '', email: '' }),
}));
