/**
 * FUNCIONES DE CÁLCULO FISCAL
 * Lógica pura para calcular ISR según normativa mexicana
 * Todas las funciones son determinísticas y sin efectos secundarios
 */

import type {
  TaxReturnInput,
  TaxReturnResult,
  DeductionsBreakdown,
} from '../types/index';
import {
  UMA_ANNUAL_2024,
  MAX_DEDUCTIONS_PERCENTAGE,
  MAX_DEDUCTIONS_UMAS,
  TUITION_LIMITS,
  ISR_BRACKETS_2024,
} from './constants';

/**
 * Calcula el total de ingresos acumulables
 * Suma todos los ingresos de diferentes fuentes
 */
function calculateAccumulableIncome(input: TaxReturnInput): number {
  // Ingresos por sueldos: 100% de percepciones
  const salaryTotal = input.salaryIncomes.reduce(
    (sum, salary) => sum + salary.totalPerceptions,
    0
  );

  // Ingresos por honorarios: ingresos menos gastos autorizados
  const professionalTotal = input.professionalIncomes.reduce(
    (sum, professional) => sum + (professional.revenue - professional.expenses),
    0
  );

  // Ingresos por arrendamiento: rentas menos deducciones autorizadas
  const rentalTotal = input.rentalIncomes.reduce(
    (sum, rental) => sum + (rental.totalRents - rental.authorizedDeductions),
    0
  );

  // Ingresos por intereses: interés real acumulable
  const interestTotal = input.interestIncomes.reduce(
    (sum, interest) => sum + interest.realInterest,
    0
  );

  return Math.max(
    0,
    salaryTotal + professionalTotal + rentalTotal + interestTotal
  );
}

/**
 * Calcula el máximo permitido de deducciones personales
 * Según límite del 15% de ingresos o 5 UMAs, lo que sea menor
 */
function calculateDeductionLimit(totalAccumulableIncome: number): number {
  const limit15Percent = totalAccumulableIncome * MAX_DEDUCTIONS_PERCENTAGE;
  const limit5UMAs = UMA_ANNUAL_2024 * MAX_DEDUCTIONS_UMAS;

  return Math.min(limit15Percent, limit5UMAs);
}

/**
 * Aplica límites específicos a colegiaturas
 * Cada nivel de educación tiene un tope máximo
 */
function applyTuitionLimits(tuitionDeductions: any[]): number {
  return tuitionDeductions.reduce((sum, tuition) => {
    const levelLimit = TUITION_LIMITS[tuition.educationLevel] || 0;
    const appliedAmount = Math.min(tuition.amount, levelLimit);
    return sum + appliedAmount;
  }, 0);
}

/**
 * Calcula el total de deducciones personales aplicables
 * Aplica límites específicos y límite general
 */
function calculateDeductions(
  input: TaxReturnInput,
  totalAccumulableIncome: number
): DeductionsBreakdown {
  const { deductions } = input;

  // Calcular subtotales por tipo de deducción
  const medicalSubtotal = deductions.medical.reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const funeralSubtotal = deductions.funeral.amount;
  const tuitionSubtotal = applyTuitionLimits(deductions.tuition);
  const donationSubtotal = deductions.donations.reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const afforeSubtotal = deductions.afforeContribution.amount;
  const mortgageSubtotal = deductions.mortgageInterest.amount;
  const healthInsuranceSubtotal = deductions.healthInsurance.amount;

  // Total antes de aplicar el límite general
  const totalBeforeLimit =
    medicalSubtotal +
    funeralSubtotal +
    tuitionSubtotal +
    donationSubtotal +
    afforeSubtotal +
    mortgageSubtotal +
    healthInsuranceSubtotal;

  // Calcular límite general
  const deductionLimit = calculateDeductionLimit(totalAccumulableIncome);

  // Aplicar límite: no puede exceder el menor de 15% o 5 UMAs
  const totalDeductionsApplied = Math.min(totalBeforeLimit, deductionLimit);
  const deductionsCapped = totalBeforeLimit > deductionLimit;

  return {
    medicalSubtotal,
    funeralSubtotal,
    tuitionSubtotal,
    donationSubtotal,
    afforeSubtotal,
    mortgageSubtotal,
    healthInsuranceSubtotal,
    totalBeforeLimit,
    deductionLimit,
    totalDeductionsApplied,
    deductionsCapped,
  };
}

/**
 * Calcula el ISR anual basado en la tarifa progresiva
 * Usa la tabla de brackets de ISR 2024
 */
function calculateAnnualISR(taxableBase: number): number {
  // Encontrar el bracket correcto
  for (const bracket of ISR_BRACKETS_2024) {
    if (taxableBase >= bracket.lowerLimit && taxableBase <= bracket.upperLimit) {
      // Aplicar fórmula: Cuota Fija + (Excedente × Tasa)
      const excess = taxableBase - bracket.lowerLimit;
      const tax = bracket.fixedQuota + excess * bracket.rate;
      return Math.round(tax * 100) / 100; // Redondear a 2 decimales
    }
  }

  return 0;
}

/**
 * Calcula el total de retenciones de ISR
 * Suma retenciones de todos los empleadores
 */
function calculateTotalWithholdings(input: TaxReturnInput): number {
  return input.salaryIncomes.reduce(
    (sum, salary) => sum + salary.withholding,
    0
  );
}

/**
 * Calcula el total de pagos provisionales
 * Suma pagos provisionales de todas las fuentes
 */
function calculateTotalProvisionalPayments(input: TaxReturnInput): number {
  const professionalPayments = input.professionalIncomes.reduce(
    (sum, prof) => sum + prof.provisionalPayments,
    0
  );
  const rentalPayments = input.rentalIncomes.reduce(
    (sum, rental) => sum + rental.provisionalPayments,
    0
  );
  return professionalPayments + rentalPayments;
}

/**
 * Calcula el total de créditos por retención en intereses (opcional avanzado)
 * Suma retenciones de ingresos por intereses
 */
function calculateInterestWithholdings(input: TaxReturnInput): number {
  return input.interestIncomes.reduce(
    (sum, interest) => sum + interest.withholding,
    0
  );
}

/**
 * FUNCIÓN PRINCIPAL: Genera el resultado completo de la declaración de ISR
 */
export function generateTaxReturn(input: TaxReturnInput): TaxReturnResult {
  // 1. Calcular ingresos totales acumulables
  const totalAccumulableIncome = calculateAccumulableIncome(input);

  // 2. Calcular deducciones personales aplicables
  const deductionsBreakdown = calculateDeductions(input, totalAccumulableIncome);
  const totalPersonalDeductions = deductionsBreakdown.totalDeductionsApplied;

  // 3. Aplicar pérdidas fiscales de años anteriores
  const priorYearLossesApplied = Math.min(
    input.otherItems.priorYearLosses,
    totalAccumulableIncome
  );

  // 4. Calcular base gravable
  const taxableBase =
    totalAccumulableIncome - totalPersonalDeductions - priorYearLossesApplied;

  // 5. Calcular ISR determinado según tarifa
  const annualTaxDetermined = calculateAnnualISR(Math.max(0, taxableBase));

  // 6. Calcular total de retenciones y pagos provisionales
  const totalWithholdings = calculateTotalWithholdings(input);
  const interestWithholdings = calculateInterestWithholdings(input);
  const totalProvisionalPayments = calculateTotalProvisionalPayments(input);
  const totalPaymentsMade =
    totalWithholdings + interestWithholdings + totalProvisionalPayments;

  // 7. Calcular saldo: (ISR determinado - Pagos realizados)
  // Positivo = a cargo, Negativo = a favor
  const taxBalance = annualTaxDetermined - totalPaymentsMade;
  const balanceType = taxBalance > 0 ? 'to_pay' : 'to_refund';

  // 8. Calcular ingresos por cada fuente (para desglose)
  const totalSalaryIncome = input.salaryIncomes.reduce(
    (sum, salary) => sum + salary.totalPerceptions,
    0
  );
  const totalProfessionalIncome = input.professionalIncomes.reduce(
    (sum, prof) => sum + (prof.revenue - prof.expenses),
    0
  );
  const totalRentalIncome = input.rentalIncomes.reduce(
    (sum, rental) => sum + (rental.totalRents - rental.authorizedDeductions),
    0
  );
  const totalInterestIncome = input.interestIncomes.reduce(
    (sum, interest) => sum + interest.realInterest,
    0
  );

  return {
    totalSalaryIncome,
    totalProfessionalIncome,
    totalRentalIncome,
    totalInterestIncome,
    totalAccumulableIncome,
    deductionsBreakdown,
    totalPersonalDeductions,
    priorYearLossesApplied,
    taxableBase: Math.max(0, taxableBase),
    annualTaxDetermined,
    totalWithholdings,
    totalProvisionalPayments,
    totalPaymentsMade,
    taxBalance,
    balanceType,
    clabeForRefund: input.otherItems.clabeForRefund,
    calculationDate: new Date(),
    taxYear: input.taxpayer.taxYear,
  };
}

/**
 * Valida que todos los datos de entrada sean correctos
 */
export function validateTaxReturnInput(input: TaxReturnInput): string[] {
  const errors: string[] = [];

  if (!input.taxpayer.name || input.taxpayer.name.trim() === '') {
    errors.push('El nombre del contribuyente es requerido');
  }

  if (input.taxpayer.taxYear < 2000 || input.taxpayer.taxYear > 2100) {
    errors.push('El año fiscal debe ser entre 2000 y 2100');
  }

  // Validar que los ingresos sean positivos
  input.salaryIncomes.forEach((salary, idx) => {
    if (salary.totalPerceptions < 0) {
      errors.push(`Ingresos por sueldos #${idx + 1}: cantidad negativa`);
    }
  });

  input.professionalIncomes.forEach((prof, idx) => {
    if (prof.revenue < 0 || prof.expenses < 0) {
      errors.push(`Ingresos por honorarios #${idx + 1}: cantidades negativas`);
    }
  });

  return errors;
}
