export type Role = 'ADMIN' | 'DOCTOR' | 'FINANCE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  doctorId?: string; // If role is DOCTOR
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  defaultFeePercentage: number; // e.g., 40
  npwp: string;
  taxStatus: 'PKP' | 'Non-PKP';
  sipNumber: string;
  isActive: boolean;
  createdAt: string;
}

export type TariffCategory = 'Rawat Jalan' | 'Rawat Inap' | 'ICU' | 'Cathlab' | 'Echo' | 'Konsul' | 'Operasi';
export type TariffType = 'BPJS' | 'Umum' | 'Asuransi' | 'VIP';

export interface Tariff {
  id: string;
  code: string;
  name: string;
  category: TariffCategory;
  type: TariffType;
  baseRate: number;
  doctorPercentage: number;
  rsPercentage: number;
  defaultTaxRate: number;
  isActive: boolean;
  updatedAt: string;
}

export interface MedicalFee {
  id: string;
  date: string;
  doctorId: string;
  doctorName: string;
  tariffId?: string;
  actionName: string;
  category: TariffCategory;
  type: TariffType;
  rate: number;
  quantity: number;
  bruto: number;
  doctorFee: number;
  rsFee: number;
  taxAmount: number;
  netto: number;
  doctorPercentage: number;
  rsPercentage: number;
  taxRate: number;
  hospital: 'RSUD' | 'RSI' | 'RSKB';
  notes?: string;
  createdAt: string;
}

export interface FormulaPreset {
  id: string;
  name: string;
  category: TariffCategory;
  doctorPercentage: number;
  rsPercentage: number;
  otherSharingPercentage: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string; // e.g., 'UPDATE_TARIFF', 'DELETE_DOCTOR'
  entityType: 'TARIFF' | 'DOCTOR' | 'FEE' | 'SETTINGS';
  entityId: string;
  oldValue?: any;
  newValue?: any;
  timestamp: string;
}

export interface SimulationResult {
  id: string;
  name: string;
  tarif: number;
  doctorPercentage: number;
  rsPercentage: number;
  taxRate: number;
  bruto: number;
  doctorFee: number;
  rsFee: number;
  taxAmount: number;
  netto: number;
}
