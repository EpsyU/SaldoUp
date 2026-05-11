/**
 * COMPONENTE: Resumen de Resultados de ISR
 * Muestra el cálculo completo de la declaración anual
 */

import React, { useRef } from 'react';
import type { TaxReturnResult } from '../types/index';
import { FiDownload, FiPrinter } from 'react-icons/fi';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface SummaryProps {
  result: TaxReturnResult;
  taxpayerName: string;
}

export const Summary: React.FC<SummaryProps> = ({ result, taxpayerName }) => {
  const summaryRef = useRef<HTMLDivElement>(null);

  const handlePrintPDF = async () => {
    if (!summaryRef.current) return;

    try {
      const canvas = await html2canvas(summaryRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'letter',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let yPosition = 10;

      if (imgHeight > pageHeight - 20) {
        // Si la imagen es muy grande, dividir en múltiples páginas
        let heightLeft = imgHeight;

        while (heightLeft >= 0) {
          pdf.addImage(imgData, 'PNG', 10, yPosition, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          if (heightLeft > 0) {
            pdf.addPage();
            yPosition = 0;
          }
        }
      } else {
        pdf.addImage(imgData, 'PNG', 10, yPosition, imgWidth, imgHeight);
      }

      pdf.save(`Declaracion_ISR_${result.taxYear}.pdf`);
    } catch (error) {
      console.error('Error generando PDF:', error);
      alert('Error al generar PDF');
    }
  };

  const isRefund = result.balanceType === 'to_refund';
  const formatCurrency = (amount: number) =>
    amount.toLocaleString('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="summary-wrapper">
      <div className="summary-actions">
        <button onClick={handlePrintPDF} className="btn-primary">
          <FiDownload /> Descargar PDF
        </button>
        <button onClick={() => window.print()} className="btn-secondary">
          <FiPrinter /> Imprimir
        </button>
      </div>

      <div ref={summaryRef} className="tax-return-document">
        {/* Encabezado */}
        <div className="document-header">
          <h1>DECLARACIÓN ANUAL DE ISR</h1>
          <h2>Persona Física</h2>
          <p className="document-date">Año Fiscal: {result.taxYear}</p>
          <p className="document-date">Fecha de Cálculo: {result.calculationDate.toLocaleDateString('es-MX')}</p>
        </div>

        {/* Datos del Contribuyente */}
        <div className="section">
          <h3>DATOS DEL CONTRIBUYENTE</h3>
          <div className="info-table">
            <div className="info-row">
              <span className="label">Nombre:</span>
              <span className="value">{taxpayerName}</span>
            </div>
          </div>
        </div>

        {/* Determinación de Ingresos */}
        <div className="section">
          <h3>I. DETERMINACIÓN DE INGRESOS ACUMULABLES</h3>

          <div className="calculation-box">
            <div className="calc-row">
              <span>1. Ingresos por Sueldos y Salarios</span>
              <span className="amount">{formatCurrency(result.totalSalaryIncome)}</span>
            </div>

            <div className="calc-row">
              <span>2. Ingresos por Honorarios / Actividad Empresarial</span>
              <span className="amount">{formatCurrency(result.totalProfessionalIncome)}</span>
            </div>

            <div className="calc-row">
              <span>3. Ingresos por Arrendamiento</span>
              <span className="amount">{formatCurrency(result.totalRentalIncome)}</span>
            </div>

            <div className="calc-row">
              <span>4. Ingresos por Intereses</span>
              <span className="amount">{formatCurrency(result.totalInterestIncome)}</span>
            </div>

            <div className="calc-row total">
              <span>TOTAL INGRESOS ACUMULABLES</span>
              <span className="amount">{formatCurrency(result.totalAccumulableIncome)}</span>
            </div>
          </div>
        </div>

        {/* Deducciones Personales */}
        <div className="section">
          <h3>II. DEDUCCIONES PERSONALES</h3>

          <div className="calculation-box">
            <div className="calc-row">
              <span>Gastos Médicos, Dentales y Hospitalarios</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.medicalSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Gastos Funerarios</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.funeralSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Colegiaturas</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.tuitionSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Donativos a Donatarias Autorizadas</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.donationSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Aportaciones al SAR/Afore</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.afforeSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Intereses Hipotecarios Reales</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.mortgageSubtotal)}
              </span>
            </div>

            <div className="calc-row">
              <span>Primas de Seguros de Gastos Médicos</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.healthInsuranceSubtotal)}
              </span>
            </div>

            <div className="calc-row subtotal">
              <span>Subtotal de Deducciones</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.totalBeforeLimit)}
              </span>
            </div>

            <div className="calc-row limit-info">
              <span>Límite Máximo Permitido (15% o 5 UMAs)</span>
              <span className="amount">
                {formatCurrency(result.deductionsBreakdown.deductionLimit)}
              </span>
            </div>

            {result.deductionsBreakdown.deductionsCapped && (
              <div className="alert alert-info">
                ⓘ Deducciones limitadas al máximo permitido por ley
              </div>
            )}

            <div className="calc-row total">
              <span>TOTAL DEDUCCIONES APLICADAS</span>
              <span className="amount">
                {formatCurrency(result.totalPersonalDeductions)}
              </span>
            </div>
          </div>
        </div>

        {/* Otros Ajustes */}
        {result.priorYearLossesApplied > 0 && (
          <div className="section">
            <h3>III. PÉRDIDAS DE EJERCICIOS ANTERIORES</h3>
            <div className="calculation-box">
              <div className="calc-row total">
                <span>Pérdidas Fiscales Aplicadas</span>
                <span className="amount">
                  ({formatCurrency(result.priorYearLossesApplied)})
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Base Gravable e ISR */}
        <div className="section">
          <h3>IV. CÁLCULO DEL ISR</h3>

          <div className="calculation-box">
            <div className="calc-row">
              <span>Total de Ingresos Acumulables</span>
              <span className="amount">{formatCurrency(result.totalAccumulableIncome)}</span>
            </div>

            <div className="calc-row">
              <span>Menos: Deducciones Personales</span>
              <span className="amount">({formatCurrency(result.totalPersonalDeductions)})</span>
            </div>

            {result.priorYearLossesApplied > 0 && (
              <div className="calc-row">
                <span>Menos: Pérdidas de Años Anteriores</span>
                <span className="amount">
                  ({formatCurrency(result.priorYearLossesApplied)})
                </span>
              </div>
            )}

            <div className="calc-row total">
              <span>BASE GRAVABLE</span>
              <span className="amount">{formatCurrency(result.taxableBase)}</span>
            </div>

            <div className="calc-row highlight">
              <span>ISR DETERMINADO SEGÚN TARIFA</span>
              <span className="amount highlight">{formatCurrency(result.annualTaxDetermined)}</span>
            </div>
          </div>
        </div>

        {/* Pagos Realizados */}
        <div className="section">
          <h3>V. PAGOS REALIZADOS</h3>

          <div className="calculation-box">
            <div className="calc-row">
              <span>Retenciones de ISR (Empleadores)</span>
              <span className="amount">{formatCurrency(result.totalWithholdings)}</span>
            </div>

            <div className="calc-row">
              <span>Pagos Provisionales Efectuados</span>
              <span className="amount">{formatCurrency(result.totalProvisionalPayments)}</span>
            </div>

            <div className="calc-row total">
              <span>TOTAL PAGOS REALIZADOS</span>
              <span className="amount">{formatCurrency(result.totalPaymentsMade)}</span>
            </div>
          </div>
        </div>

        {/* Resultado Final */}
        <div className={`section result-section ${isRefund ? 'refund' : 'payment'}`}>
          <h3>VI. RESULTADO FINAL</h3>

          <div className={`calculation-box ${isRefund ? 'refund-box' : 'payment-box'}`}>
            <div className="calc-row final-result">
              <span>ISR Determinado</span>
              <span className="amount">{formatCurrency(result.annualTaxDetermined)}</span>
            </div>

            <div className="calc-row final-result">
              <span>Menos: Total Pagos Realizados</span>
              <span className="amount">({formatCurrency(result.totalPaymentsMade)})</span>
            </div>

            <div className="calc-row final-balance">
              <span className="label-balance">
                {isRefund ? '✓ SALDO A FAVOR (Devolución)' : '⚠ SALDO A CARGO (A Pagar)'}
              </span>
              <span className={`amount balance ${isRefund ? 'refund-amount' : 'payment-amount'}`}>
                {formatCurrency(Math.abs(result.taxBalance))}
              </span>
            </div>

            {isRefund && result.clabeForRefund && (
              <div className="clabe-info">
                <p>
                  <strong>CLABE para Devolución:</strong> {result.clabeForRefund}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Notas */}
        <div className="section notes">
          <h3>NOTAS IMPORTANTES</h3>
          <ul>
            <li>Este documento es una simulación con propósitos educativos.</li>
            <li>
              Los cálculos se basan en la tarifa de ISR 2024 para persona física.
            </li>
            <li>
              Es recomendable consultar con un asesor fiscal profesional para la
              declaración real.
            </li>
            <li>
              {isRefund && result.clabeForRefund
                ? 'Para recibir tu devolución, asegúrate de que la CLABE sea correcta.'
                : 'Verifica el cálculo y prepara el pago si es necesario.'}
            </li>
          </ul>
        </div>

        {/* Pie */}
        <div className="document-footer">
          <p>Generado por SaldoUp - Declaración Anual de ISR</p>
          <p>
            {result.calculationDate.toLocaleDateString('es-MX', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </div>
  );
};
