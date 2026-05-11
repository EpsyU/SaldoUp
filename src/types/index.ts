/**
 * TIPOS DE DATOS - Declaración Anual de ISR para Persona Física
 * Estructura de datos que representa todos los elementos de una declaración de ISR
 */

// ==================== TIPOS PARA INGRESOS ====================

/** Ingresos por sueldos/salarios */
export interface SalaryIncome {
  id: string;
  employerName: string;
  totalPerceptions: number; // Percepciones brutas
  withholding: number; // ISR retenido
  employmentSubsidy: number; // Subsidio al empleo (si aplica)
}

/** Ingresos por honorarios/actividad empresarial */
export interface ProfessionalIncome {
  id: string;
  description: string;
  revenue: number; // Ingresos cobrados
  expenses: number; // Gastos autorizados
  provisionalPayments: number; // Pagos provisionales de ISR efectuados
}

/** Ingresos por arrendamiento */
export interface RentalIncome {
  id: string;
  propertyDescription: string;
  totalRents: number;
  authorizedDeductions: number; // Predial, mantenimiento, etc.
  provisionalPayments: number;
}

/** Ingresos por intereses/dividendos */
export interface InterestIncome {
  id: string;
  source: string;
  nominalAmount: number;
  realInterest: number; // Interés real acumulable
  withholding: number; // Retención de ISR
}

// ==================== TIPOS PARA DEDUCCIONES PERSONALES ====================

/** Deducción por gastos médicos */
export interface MedicalDeduction {
  id: string;
  type: 'medical' | 'dental' | 'hospital';
  description: string;
  amount: number;
}

/** Deducción por gastos funerarios */
export interface FuneralDeduction {
  amount: number;
}

/** Deducción por colegiaturas */
export interface TuitionDeduction {
  id: string;
  educationLevel: 'preschool' | 'primary' | 'secondary' | 'high_school' | 'college' | 'postgraduate';
  schoolName: string;
  amount: number;
}

/** Deducción por donativos */
export interface DonationDeduction {
  id: string;
  organizationName: string;
  amount: number;
}

/** Deducción por aportaciones al SAR/Afore */
export interface AfforeContribution {
  amount: number;
}

/** Deducción por intereses hipotecarios */
export interface MortgageInterestDeduction {
  amount: number;
}

/** Deducción por primas de seguros de gastos médicos */
export interface HealthInsuranceDeduction {
  amount: number;
}

/** Todas las deducciones personales del contribuyente */
export interface PersonalDeductions {
  medical: MedicalDeduction[];
  funeral: FuneralDeduction;
  tuition: TuitionDeduction[];
  donations: DonationDeduction[];
  afforeContribution: AfforeContribution;
  mortgageInterest: MortgageInterestDeduction;
  healthInsurance: HealthInsuranceDeduction;
}

// ==================== OTROS ELEMENTOS ====================

/** Información de otros estímulos e incentivos */
export interface OtherItems {
  priorYearLosses: number; // Pérdidas fiscales de años anteriores
  taxCredits: number; // Créditos fiscales disponibles
  clabeForRefund?: string; // CLABE para recibir devoluciones
}

// ==================== DATOS DEL CONTRIBUYENTE ====================

/** Información básica del contribuyente */
export interface TaxpayerInfo {
  name: string;
  rfc?: string; // RFC es opcional para esta simulación
  taxYear: number;
}

// ==================== DATOS COMPLETOS DE ENTRADA ====================

/** Estructura principal que contiene todos los datos de entrada para calcular ISR */
export interface TaxReturnInput {
  taxpayer: TaxpayerInfo;
  salaryIncomes: SalaryIncome[];
  professionalIncomes: ProfessionalIncome[];
  rentalIncomes: RentalIncome[];
  interestIncomes: InterestIncome[];
  deductions: PersonalDeductions;
  otherItems: OtherItems;
}

// ==================== DATOS DE SALIDA (RESULTADO) ====================

/** Desglose detallado de deducciones personales aplicadas */
export interface DeductionsBreakdown {
  medicalSubtotal: number;
  funeralSubtotal: number;
  tuitionSubtotal: number;
  donationSubtotal: number;
  afforeSubtotal: number;
  mortgageSubtotal: number;
  healthInsuranceSubtotal: number;
  totalBeforeLimit: number;
  deductionLimit: number; // Límite del 15% o 5 UMAs
  totalDeductionsApplied: number;
  deductionsCapped: boolean; // true si se aplicó el límite
}

/** Resultado final del cálculo de ISR */
export interface TaxReturnResult {
  // Ingresos
  totalSalaryIncome: number;
  totalProfessionalIncome: number; // Utilidad después de gastos
  totalRentalIncome: number; // Renta neta
  totalInterestIncome: number;
  totalAccumulableIncome: number; // Total de ingresos acumulables

  // Deducciones
  deductionsBreakdown: DeductionsBreakdown;
  totalPersonalDeductions: number;

  // Otros ajustes
  priorYearLossesApplied: number;

  // Base y cálculo
  taxableBase: number; // Base gravable
  annualTaxDetermined: number; // ISR determinado

  // Pagos realizados
  totalWithholdings: number; // Total de retenciones
  totalProvisionalPayments: number; // Total de pagos provisionales
  totalPaymentsMade: number; // Retenciones + Provisionales

  // Resultado final
  taxBalance: number; // Positivo = a cargo, Negativo = a favor
  balanceType: 'to_pay' | 'to_refund'; // Tipo de saldo
  clabeForRefund?: string;

  // Metadatos
  calculationDate: Date;
  taxYear: number;
}

/** Interface para errores de validación */
export interface ValidationError {
  field: string;
  message: string;
}
