/**
 * DATOS DE EJEMPLO - Caso Realista de Declaración de ISR
 * Simula un contribuyente típico con ingresos mixtos
 */

import type { TaxReturnInput } from '../types/index';

export const sampleData: TaxReturnInput = {
  taxpayer: {
    name: 'Juan Pérez González',
    rfc: 'PEGJ850615XYZ', // Opcional, solo para referencia
    taxYear: 2024,
  },

  // ==================== INGRESOS POR SUELDOS ====================
  salaryIncomes: [
    {
      id: 'salary-1',
      employerName: 'Empresa Tecnológica S.A.',
      totalPerceptions: 480000, // $480,000 anuales brutos
      withholding: 52800, // ISR retenido durante el año
      employmentSubsidy: 1500, // Subsidio al empleo (exento, pero referencia)
    },
    {
      id: 'salary-2',
      employerName: 'Consultoría Empresarial Ltd.',
      totalPerceptions: 120000, // $120,000 anuales
      withholding: 8400, // ISR retenido
      employmentSubsidy: 0,
    },
  ],

  // ==================== INGRESOS POR HONORARIOS / ACTIVIDAD EMPRESARIAL ====================
  professionalIncomes: [
    {
      id: 'prof-1',
      description: 'Servicios de consultoría independiente',
      revenue: 150000, // Ingresos cobrados
      expenses: 45000, // Gastos autorizados (oficina, software, material)
      provisionalPayments: 9000, // Pagos provisionales de ISR realizados (4 trimestres)
    },
  ],

  // ==================== INGRESOS POR ARRENDAMIENTO ====================
  rentalIncomes: [
    {
      id: 'rental-1',
      propertyDescription: 'Apartamento en zona residencial',
      totalRents: 84000, // $7,000 mensuales × 12
      authorizedDeductions: 18000, // Predial, mantenimiento, seguros, etc.
      provisionalPayments: 3000,
    },
  ],

  // ==================== INGRESOS POR INTERESES / DIVIDENDOS ====================
  interestIncomes: [
    {
      id: 'interest-1',
      source: 'Cuenta de ahorro en banco',
      nominalAmount: 25000,
      realInterest: 12500, // Interés real después de inflación
      withholding: 1875, // Retención del 15% (típica)
    },
  ],

  // ==================== DEDUCCIONES PERSONALES ====================
  deductions: {
    // Gastos médicos, dentales, hospitalarios
    medical: [
      {
        id: 'med-1',
        type: 'medical',
        description: 'Consultas médicas y análisis clínicos',
        amount: 8000,
      },
      {
        id: 'med-2',
        type: 'dental',
        description: 'Tratamiento dental - endodoncia',
        amount: 5000,
      },
      {
        id: 'med-3',
        type: 'hospital',
        description: 'Hospitalización de emergencia',
        amount: 12000,
      },
    ],

    // Gastos funerarios
    funeral: {
      amount: 3500,
    },

    // Colegiaturas por nivel educativo
    tuition: [
      {
        id: 'tuition-1',
        educationLevel: 'primary',
        schoolName: 'Escuela Primaria Los Niños',
        amount: 12000,
      },
      {
        id: 'tuition-2',
        educationLevel: 'high_school',
        schoolName: 'Preparatoria Central',
        amount: 16000,
      },
      {
        id: 'tuition-3',
        educationLevel: 'college',
        schoolName: 'Universidad Privada XYZ',
        amount: 22000,
      },
    ],

    // Donativos a organizaciones autorizadas
    donations: [
      {
        id: 'donation-1',
        organizationName: 'Cruz Roja Mexicana',
        amount: 5000,
      },
      {
        id: 'donation-2',
        organizationName: 'Asociación de Niños Desamparados',
        amount: 3000,
      },
    ],

    // Aportaciones voluntarias al SAR/Afore
    afforeContribution: {
      amount: 12000,
    },

    // Intereses reales de crédito hipotecario
    mortgageInterest: {
      amount: 45000, // Aproximadamente $45,000 en el primer año
    },

    // Primas de seguros de gastos médicos
    healthInsurance: {
      amount: 8500,
    },
  },

  // ==================== OTROS ESTÍMULOS E INCENTIVOS ====================
  otherItems: {
    priorYearLosses: 0, // No hay pérdidas de ejercicios anteriores
    taxCredits: 0, // No hay créditos fiscales disponibles
    clabeForRefund: '002280002000000000', // CLABE para recibir devoluciones
  },
};

/**
 * Caso alternativo: Contribuyente con ingresos bajos
 * Útil para probar límites de deducciones
 */
export const sampleDataLowIncome: TaxReturnInput = {
  taxpayer: {
    name: 'María García López',
    rfc: 'GALM900320XYZ',
    taxYear: 2024,
  },

  salaryIncomes: [
    {
      id: 'salary-1',
      employerName: 'Pequeña Empresa Local',
      totalPerceptions: 150000,
      withholding: 12000,
      employmentSubsidy: 2000,
    },
  ],

  professionalIncomes: [],
  rentalIncomes: [],
  interestIncomes: [],

  deductions: {
    medical: [
      {
        id: 'med-1',
        type: 'medical',
        description: 'Consultas médicas',
        amount: 4000,
      },
    ],
    funeral: { amount: 0 },
    tuition: [
      {
        id: 'tuition-1',
        educationLevel: 'primary',
        schoolName: 'Escuela Local',
        amount: 10000,
      },
    ],
    donations: [
      {
        id: 'donation-1',
        organizationName: 'Caridad Local',
        amount: 2000,
      },
    ],
    afforeContribution: { amount: 5000 },
    mortgageInterest: { amount: 0 },
    healthInsurance: { amount: 3000 },
  },

  otherItems: {
    priorYearLosses: 0,
    taxCredits: 0,
  },
};

/**
 * Caso con saldo a favor
 * Contribuyente que pagó más de lo debido
 */
export const sampleDataRefund: TaxReturnInput = {
  taxpayer: {
    name: 'Carlos Rodríguez Martínez',
    rfc: 'ROMC800715XYZ',
    taxYear: 2024,
  },

  salaryIncomes: [
    {
      id: 'salary-1',
      employerName: 'Corporación Multinacional',
      totalPerceptions: 600000,
      withholding: 95000, // Retención alta
      employmentSubsidy: 0,
    },
  ],

  professionalIncomes: [],
  rentalIncomes: [],
  interestIncomes: [],

  deductions: {
    medical: [],
    funeral: { amount: 0 },
    tuition: [],
    donations: [],
    afforeContribution: { amount: 20000 },
    mortgageInterest: { amount: 60000 },
    healthInsurance: { amount: 12000 },
  },

  otherItems: {
    priorYearLosses: 0,
    taxCredits: 0,
    clabeForRefund: '012345678900123456',
  },
};
