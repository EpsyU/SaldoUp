/**
 * CONSTANTES FISCALES - Tablas y Límites para Cálculos de ISR
 * Basado en normativa mexicana de ISR para persona física
 */

// ==================== UMA (Unidad de Medida y Actualización) ====================
// UMA anual 2024 = $37,844.40 (usaremos este valor)
export const UMA_ANNUAL_2024 = 37844.40;
export const UMA_DAILY_2024 = 103.40;

// ==================== LÍMITES DE DEDUCCIONES PERSONALES ====================

// Límite general: 15% de ingresos o 5 UMAs anuales, el menor
export const MAX_DEDUCTIONS_PERCENTAGE = 0.15;
export const MAX_DEDUCTIONS_UMAS = 5;

// Límites específicos por nivel de educación para colegiaturas
export const TUITION_LIMITS: Record<string, number> = {
  preschool: 14200, // Preescolar
  primary: 14200, // Primaria
  secondary: 14200, // Secundaria
  high_school: 17700, // Preparatoria
  college: 23000, // Licenciatura/Profesional
  postgraduate: 23000, // Posgrado
};

// ==================== TARIFA DEL ISR 2024 ====================
/**
 * Tarifa progresiva de ISR para persona física (2024)
 * Estructura: límite inferior, cuota fija, porcentaje sobre excedente
 */
export const ISR_BRACKETS_2024 = [
  { lowerLimit: 0, upperLimit: 7382.33, fixedQuota: 0, rate: 0.01 },
  {
    lowerLimit: 7382.33,
    upperLimit: 61372.76,
    fixedQuota: 73.82,
    rate: 0.06,
  },
  {
    lowerLimit: 61372.76,
    upperLimit: 127926.12,
    fixedQuota: 3276.37,
    rate: 0.11,
  },
  {
    lowerLimit: 127926.12,
    upperLimit: 190625.79,
    fixedQuota: 10194.63,
    rate: 0.16,
  },
  {
    lowerLimit: 190625.79,
    upperLimit: 252734.19,
    fixedQuota: 20041.28,
    rate: 0.19,
  },
  {
    lowerLimit: 252734.19,
    upperLimit: 315789.47,
    fixedQuota: 31926.52,
    rate: 0.21,
  },
  {
    lowerLimit: 315789.47,
    upperLimit: 378947.37,
    fixedQuota: 45854.96,
    rate: 0.22,
  },
  {
    lowerLimit: 378947.37,
    upperLimit: 442105.26,
    fixedQuota: 60788.61,
    rate: 0.24,
  },
  {
    lowerLimit: 442105.26,
    upperLimit: 505263.16,
    fixedQuota: 76797.48,
    rate: 0.25,
  },
  {
    lowerLimit: 505263.16,
    upperLimit: 568421.05,
    fixedQuota: 93879.78,
    rate: 0.26,
  },
  {
    lowerLimit: 568421.05,
    upperLimit: 631578.95,
    fixedQuota: 112038.92,
    rate: 0.27,
  },
  {
    lowerLimit: 631578.95,
    upperLimit: 694736.84,
    fixedQuota: 131277.30,
    rate: 0.28,
  },
  {
    lowerLimit: 694736.84,
    upperLimit: 757894.74,
    fixedQuota: 151597.88,
    rate: 0.29,
  },
  {
    lowerLimit: 757894.74,
    upperLimit: 821052.63,
    fixedQuota: 173003.08,
    rate: 0.30,
  },
  {
    lowerLimit: 821052.63,
    upperLimit: 884210.53,
    fixedQuota: 195495.23,
    rate: 0.32,
  },
  {
    lowerLimit: 884210.53,
    upperLimit: Infinity,
    fixedQuota: 219091.93,
    rate: 0.35,
  },
];

// ==================== MENSAJES Y TEXTOS ====================

export const MESSAGES = {
  deductionCapApplied: `Se aplicó el límite máximo de deducciones personales. El límite es del 15% de tus ingresos totales o 5 UMAs anuales (lo que sea menor).`,
  noTaxPayable: 'No hay ISR a pagar. Tienes saldo a favor para devolución.',
  requiresCLABE: 'Para recibir la devolución, es recomendable proporcionár tu CLABE.',
  warningHighDeductions: 'Verifica que tus deducciones cumplan con los requisitos legales.',
};

// ==================== ENUMERATIONS ====================

export const IncomeType = {
  SALARY: 'salary',
  PROFESSIONAL: 'professional',
  RENTAL: 'rental',
  INTEREST: 'interest',
} as const;

export const DeductionType = {
  MEDICAL: 'medical',
  FUNERAL: 'funeral',
  TUITION: 'tuition',
  DONATION: 'donation',
  AFORRE: 'aforre',
  MORTGAGE: 'mortgage',
  HEALTH_INSURANCE: 'health_insurance',
} as const;
