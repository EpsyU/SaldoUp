/**
 * COMPONENTE: Asistente/Wizard
 * Orquesta el flujo de entrada de datos y cálculos
 */

import React, { useState, useEffect } from 'react';
import type {
  TaxReturnInput,
  TaxReturnResult,
} from '../types/index';
import { generateTaxReturn, validateTaxReturnInput } from '../utils/taxCalculations';
import { sampleData, sampleDataLowIncome, sampleDataRefund } from '../data/sampleData';
import { IncomeForm } from './IncomeForm';
import { OtherIncomeForm } from './OtherIncomeForm';
import { DeductionsForm } from './DeductionsForm';
import { OthersForm } from './OthersForm';
import { Summary } from './Summary';
import { FiChevronRight, FiChevronLeft, FiCheck } from 'react-icons/fi';

type WizardStep = 'info' | 'income' | 'deductions' | 'others' | 'result';

interface WizardProps {
  initialData?: TaxReturnInput;
}

export const Wizard: React.FC<WizardProps> = ({ initialData }) => {
  const [currentStep, setCurrentStep] = useState<WizardStep>('info');
  const [data, setData] = useState<TaxReturnInput>(
    initialData || {
      taxpayer: {
        name: '',
        taxYear: 2024,
      },
      salaryIncomes: [],
      professionalIncomes: [],
      rentalIncomes: [],
      interestIncomes: [],
      deductions: {
        medical: [],
        funeral: { amount: 0 },
        tuition: [],
        donations: [],
        afforeContribution: { amount: 0 },
        mortgageInterest: { amount: 0 },
        healthInsurance: { amount: 0 },
      },
      otherItems: {
        priorYearLosses: 0,
        taxCredits: 0,
      },
    }
  );

  const [result, setResult] = useState<TaxReturnResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  // Cargar datos desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem('taxReturnData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading saved data');
      }
    }
  }, []);

  // Guardar datos en localStorage
  useEffect(() => {
    localStorage.setItem('taxReturnData', JSON.stringify(data));
  }, [data]);

  const steps: { id: WizardStep; label: string; icon: string }[] = [
    { id: 'info', label: 'Información', icon: '👤' },
    { id: 'income', label: 'Ingresos', icon: '💰' },
    { id: 'deductions', label: 'Deducciones', icon: '📝' },
    { id: 'others', label: 'Otros Datos', icon: '📋' },
    { id: 'result', label: 'Resultado', icon: '✓' },
  ];

  const handleLoadSampleData = (sample: TaxReturnInput) => {
    setData(sample);
    setCurrentStep('income');
  };

  const handleCalculate = () => {
    const validationErrors = validateTaxReturnInput(data);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const taxResult = generateTaxReturn(data);
    setResult(taxResult);
    setCurrentStep('result');
    setErrors([]);
  };

  const handleNextStep = () => {
    if (currentStep === 'info') {
      if (!data.taxpayer.name.trim()) {
        setErrors(['Por favor ingresa tu nombre']);
        return;
      }
      setCurrentStep('income');
    } else if (currentStep === 'income') {
      if (
        data.salaryIncomes.length === 0 &&
        data.professionalIncomes.length === 0 &&
        data.rentalIncomes.length === 0 &&
        data.interestIncomes.length === 0
      ) {
        setErrors(['Debes agregar al menos una fuente de ingresos']);
        return;
      }
      setCurrentStep('deductions');
    } else if (currentStep === 'deductions') {
      setCurrentStep('others');
    } else if (currentStep === 'others') {
      handleCalculate();
    }
    setErrors([]);
  };

  const handlePrevStep = () => {
    const stepOrder: WizardStep[] = ['info', 'income', 'deductions', 'others', 'result'];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
    setErrors([]);
  };

  const handleRestart = () => {
    setCurrentStep('info');
    setData({
      taxpayer: {
        name: '',
        taxYear: 2024,
      },
      salaryIncomes: [],
      professionalIncomes: [],
      rentalIncomes: [],
      interestIncomes: [],
      deductions: {
        medical: [],
        funeral: { amount: 0 },
        tuition: [],
        donations: [],
        afforeContribution: { amount: 0 },
        mortgageInterest: { amount: 0 },
        healthInsurance: { amount: 0 },
      },
      otherItems: {
        priorYearLosses: 0,
        taxCredits: 0,
      },
    });
    setResult(null);
    setErrors([]);
  };

  // Calcular total de ingresos para límite de deducciones
  const totalIncome =
    data.salaryIncomes.reduce((sum, s) => sum + s.totalPerceptions, 0) +
    data.professionalIncomes.reduce((sum, p) => sum + (p.revenue - p.expenses), 0) +
    data.rentalIncomes.reduce((sum, r) => sum + (r.totalRents - r.authorizedDeductions), 0) +
    data.interestIncomes.reduce((sum, i) => sum + i.realInterest, 0);

  return (
    <div className="wizard-container">
      {/* Progress Indicator */}
      <div className="progress-indicator">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div
              className={`step ${step.id === currentStep ? 'active' : ''} ${
                steps.findIndex((s) => s.id === step.id) < steps.findIndex((s) => s.id === currentStep)
                  ? 'completed'
                  : ''
              }`}
              onClick={() => {
                if (step.id === 'result' && !result) return;
                setCurrentStep(step.id);
              }}
              style={{
                cursor:
                  step.id === 'result' && !result
                    ? 'not-allowed'
                    : 'pointer',
              }}
            >
              <div className="step-circle">
                {steps.findIndex((s) => s.id === step.id) < steps.findIndex((s) => s.id === currentStep) ? (
                  <FiCheck />
                ) : (
                  <span>{step.icon}</span>
                )}
              </div>
              <div className="step-label">{step.label}</div>
            </div>
            {index < steps.length - 1 && <div className="step-connector"></div>}
          </React.Fragment>
        ))}
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="alert alert-error">
          <h4>Errores de Validación:</h4>
          <ul>
            {errors.map((error, idx) => (
              <li key={idx}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Content Area */}
      <div className="wizard-content">
        {/* Step: Información */}
        {currentStep === 'info' && (
          <div className="wizard-step">
            <h2>Información del Contribuyente</h2>
            <p className="step-description">
              Comencemos por capturar tu información básica. Esta aplicación te ayudará a
              simular tu declaración anual de ISR.
            </p>

            <div className="form-section">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre Completo *</label>
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={data.taxpayer.name}
                    onChange={(e) =>
                      setData({
                        ...data,
                        taxpayer: { ...data.taxpayer, name: e.target.value },
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Año Fiscal</label>
                  <input
                    type="number"
                    value={data.taxpayer.taxYear}
                    onChange={(e) =>
                      setData({
                        ...data,
                        taxpayer: {
                          ...data.taxpayer,
                          taxYear: parseInt(e.target.value),
                        },
                      })
                    }
                    min="2000"
                    max="2100"
                  />
                </div>

                <div className="form-group">
                  <label>RFC (Opcional)</label>
                  <input
                    type="text"
                    placeholder="Tu RFC"
                    value={data.taxpayer.rfc || ''}
                    onChange={(e) =>
                      setData({
                        ...data,
                        taxpayer: { ...data.taxpayer, rfc: e.target.value || undefined },
                      })
                    }
                    maxLength={13}
                  />
                </div>
              </div>

              <div className="info-box">
                <h4>📘 Acerca de esta Aplicación</h4>
                <p>
                  <strong>SaldoUp</strong> es una herramienta para preparar y revisar tu declaración anual de ISR para
                  personas físicas en México. Todos los cálculos se realizan localmente en
                  tu navegador, sin enviar datos a servidores externos.
                </p>
                <p>
                  <strong>Nota:</strong> Esta herramienta está diseñada para ayudarte a entender y organizar tu declaración anual de ISR. Para presentar
                  tu declaración oficial ante el SAT, usa el sistema del SAT o consulta con un profesional.
                </p>
              </div>

              <div className="sample-data-section">
                <h4>Cargar datos preconfigurados</h4>
                <p>Para avanzar rápidamente, utiliza datos preconfigurados que muestran escenarios fiscales reales.</p>
                <div className="button-group">
                  <button
                    onClick={() => handleLoadSampleData(sampleData)}
                    className="btn-sample"
                  >
                    Caso Completo
                  </button>
                  <button
                    onClick={() => handleLoadSampleData(sampleDataLowIncome)}
                    className="btn-sample"
                  >
                    Ingresos Bajos
                  </button>
                  <button
                    onClick={() => handleLoadSampleData(sampleDataRefund)}
                    className="btn-sample"
                  >
                    Con Devolución
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step: Ingresos */}
        {currentStep === 'income' && (
          <div className="wizard-step">
            <h2>Captura de Ingresos</h2>
            <p className="step-description">
              Ingresa todos tus ingresos de diferentes fuentes. Puedes agregar múltiples
              empleadores, actividades profesionales, propiedades en arrendamiento e
              inversiones.
            </p>

            <IncomeForm
              salaries={data.salaryIncomes}
              onChange={(salaries) => setData({ ...data, salaryIncomes: salaries })}
            />

            <OtherIncomeForm
              professionalIncomes={data.professionalIncomes}
              rentalIncomes={data.rentalIncomes}
              interestIncomes={data.interestIncomes}
              onProfessionalChange={(prof) =>
                setData({ ...data, professionalIncomes: prof })
              }
              onRentalChange={(rental) => setData({ ...data, rentalIncomes: rental })}
              onInterestChange={(interest) =>
                setData({ ...data, interestIncomes: interest })
              }
            />
          </div>
        )}

        {/* Step: Deducciones */}
        {currentStep === 'deductions' && (
          <div className="wizard-step">
            <h2>Deducciones Personales</h2>
            <p className="step-description">
              Captura tus deducciones autorizadas. Ten en cuenta que el total de
              deducciones personales está limitado al 15% de tus ingresos o 5 UMAs
              anuales, lo que sea menor.
            </p>

            <DeductionsForm
              deductions={data.deductions}
              totalIncome={totalIncome}
              onChange={(deductions) => setData({ ...data, deductions })}
            />
          </div>
        )}

        {/* Step: Otros Datos */}
        {currentStep === 'others' && (
          <div className="wizard-step">
            <h2>Otros Datos y Estímulos</h2>
            <p className="step-description">
              Ingresa información sobre pérdidas fiscales, créditos disponibles y tus
              datos bancarios para recibir devoluciones.
            </p>

            <OthersForm
              otherItems={data.otherItems}
              onChange={(items) => setData({ ...data, otherItems: items })}
            />
          </div>
        )}

        {/* Step: Resultado */}
        {currentStep === 'result' && result && (
          <div className="wizard-step">
            <h2>Tu Declaración Anual de ISR</h2>
            <Summary
              result={result}
              taxpayerName={data.taxpayer.name}
            />
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="wizard-navigation">
        <button
          onClick={handlePrevStep}
          disabled={currentStep === 'info'}
          className="btn-secondary"
        >
          <FiChevronLeft /> Anterior
        </button>

        {currentStep !== 'result' && (
          <button onClick={handleNextStep} className="btn-primary">
            {currentStep === 'others' ? 'Calcular y Ver Resultado' : 'Siguiente'}{' '}
            <FiChevronRight />
          </button>
        )}

        {currentStep === 'result' && (
          <button onClick={handleRestart} className="btn-secondary">
            Iniciar Nueva Declaración
          </button>
        )}
      </div>
    </div>
  );
};
