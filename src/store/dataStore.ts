import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Doctor, Tariff, MedicalFee, AuditLog, FormulaPreset } from '../types';

interface DataState {
  doctors: Doctor[];
  tariffs: Tariff[];
  fees: MedicalFee[];
  auditLogs: AuditLog[];
  formulas: FormulaPreset[];
  
  // Doctor Actions
  addDoctor: (doctor: Omit<Doctor, 'id' | 'createdAt'>) => void;
  updateDoctor: (id: string, doctor: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  
  // Tariff Actions
  addTariff: (tariff: Omit<Tariff, 'id' | 'updatedAt'>) => void;
  updateTariff: (id: string, tariff: Partial<Tariff>) => void;
  deleteTariff: (id: string) => void;
  
  // Fee Actions
  addFee: (fee: Omit<MedicalFee, 'id' | 'createdAt'>) => void;
  updateFee: (id: string, fee: Partial<MedicalFee>) => void;
  deleteFee: (id: string) => void;
  
  // Audit Actions
  addAuditLog: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      doctors: [
        { id: 'd-benny', name: 'dr. Benny Antama Syant, Sp.JP', specialization: 'Jantung dan Pembuluh Darah', defaultFeePercentage: 45, npwp: 'XX.XXX.XXX.X-XXX.000', taxStatus: 'PKP', sipNumber: 'SIP/BENNY/2026', isActive: true, createdAt: new Date().toISOString() },
        { id: 'd2', name: 'Dr. Siti Aminah, Sp.OG', specialization: 'Kandungan', defaultFeePercentage: 45, npwp: '98.765.432.1-098.000', taxStatus: 'Non-PKP', sipNumber: 'SIP/456/2024', isActive: true, createdAt: new Date().toISOString() },
      ],
      tariffs: [
        { id: 't1', code: 'EC001', name: 'Echocardiography (USG Jantung)', category: 'Echo', type: 'Umum', baseRate: 750000, doctorPercentage: 40, rsPercentage: 60, defaultTaxRate: 0.05, isActive: true, updatedAt: new Date().toISOString() },
        { id: 't2', code: 'CL001', name: 'Diagnostic Coronary Angiography', category: 'Cathlab', type: 'Umum', baseRate: 12500000, doctorPercentage: 35, rsPercentage: 65, defaultTaxRate: 0.05, isActive: true, updatedAt: new Date().toISOString() },
        { id: 't3', code: 'KJ001', name: 'Konsul Jantung Spesialis', category: 'Konsul', type: 'Umum', baseRate: 350000, doctorPercentage: 45, rsPercentage: 55, defaultTaxRate: 0.05, isActive: true, updatedAt: new Date().toISOString() },
      ],
      fees: [],
      auditLogs: [],
      formulas: [
        { id: 'f1', name: 'Default Specialist', category: 'Rawat Jalan', doctorPercentage: 40, rsPercentage: 60, otherSharingPercentage: 0 },
        { id: 'f2', name: 'Major Surgery', category: 'Operasi', doctorPercentage: 35, rsPercentage: 55, otherSharingPercentage: 10 },
      ],
      
      addDoctor: (doc) => set((state) => ({
        doctors: [...state.doctors, { ...doc, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() }]
      })),
      updateDoctor: (id, doc) => set((state) => ({
        doctors: state.doctors.map((d) => (d.id === id ? { ...d, ...doc } : d))
      })),
      deleteDoctor: (id) => set((state) => ({
        doctors: state.doctors.filter((d) => d.id !== id)
      })),
      
      addTariff: (t) => set((state) => ({
        tariffs: [...state.tariffs, { ...t, id: Math.random().toString(36).substr(2, 9), updatedAt: new Date().toISOString() }]
      })),
      updateTariff: (id, t) => set((state) => ({
        tariffs: state.tariffs.map((item) => (item.id === id ? { ...item, ...t, updatedAt: new Date().toISOString() } : item))
      })),
      deleteTariff: (id) => set((state) => ({
        tariffs: state.tariffs.filter((item) => item.id !== id)
      })),
      
      addFee: (fee) => set((state) => ({
        fees: [...state.fees, { ...fee, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() }]
      })),
      updateFee: (id, fee) => set((state) => ({
        fees: state.fees.map((f) => (f.id === id ? { ...f, ...fee } : f))
      })),
      deleteFee: (id) => set((state) => ({
        fees: state.fees.filter((f) => f.id !== id)
      })),
      
      addAuditLog: (log) => set((state) => ({
        auditLogs: [{ ...log, id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toISOString() }, ...state.auditLogs]
      })),
    }),
    { name: 'medshare-data' }
  )
);
