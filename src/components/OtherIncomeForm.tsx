/**
 * COMPONENTE: Formulario de Otros Ingresos
 * Captura ingresos por: Honorarios/Actividad empresarial, Arrendamiento, Intereses
 */

import React, { useState } from 'react';
import type { ProfessionalIncome, RentalIncome, InterestIncome } from '../types/index';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface OtherIncomeProps {
  professionalIncomes: ProfessionalIncome[];
  rentalIncomes: RentalIncome[];
  interestIncomes: InterestIncome[];
  onProfessionalChange: (data: ProfessionalIncome[]) => void;
  onRentalChange: (data: RentalIncome[]) => void;
  onInterestChange: (data: InterestIncome[]) => void;
}

export const OtherIncomeForm: React.FC<OtherIncomeProps> = ({
  professionalIncomes,
  rentalIncomes,
  interestIncomes,
  onProfessionalChange,
  onRentalChange,
  onInterestChange,
}) => {
  const [expandedProfessional, setExpandedProfessional] = useState(true);
  const [expandedRental, setExpandedRental] = useState(true);
  const [expandedInterest, setExpandedInterest] = useState(true);

  // ==================== INGRESOS PROFESIONALES ====================

  const handleAddProfessional = () => {
    const newProfessional: ProfessionalIncome = {
      id: `prof-${Date.now()}`,
      description: '',
      revenue: 0,
      expenses: 0,
      provisionalPayments: 0,
    };
    onProfessionalChange([...professionalIncomes, newProfessional]);
  };

  const handleRemoveProfessional = (id: string) => {
    onProfessionalChange(professionalIncomes.filter((p) => p.id !== id));
  };

  const handleUpdateProfessional = (
    id: string,
    field: keyof ProfessionalIncome,
    value: any
  ) => {
    onProfessionalChange(
      professionalIncomes.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      )
    );
  };

  const professionalTotal = professionalIncomes.reduce(
    (sum, p) => sum + (p.revenue - p.expenses || 0),
    0
  );

  // ==================== INGRESOS POR ARRENDAMIENTO ====================

  const handleAddRental = () => {
    const newRental: RentalIncome = {
      id: `rental-${Date.now()}`,
      propertyDescription: '',
      totalRents: 0,
      authorizedDeductions: 0,
      provisionalPayments: 0,
    };
    onRentalChange([...rentalIncomes, newRental]);
  };

  const handleRemoveRental = (id: string) => {
    onRentalChange(rentalIncomes.filter((r) => r.id !== id));
  };

  const handleUpdateRental = (
    id: string,
    field: keyof RentalIncome,
    value: any
  ) => {
    onRentalChange(
      rentalIncomes.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      )
    );
  };

  const rentalTotal = rentalIncomes.reduce(
    (sum, r) => sum + (r.totalRents - r.authorizedDeductions || 0),
    0
  );

  // ==================== INGRESOS POR INTERESES ====================

  const handleAddInterest = () => {
    const newInterest: InterestIncome = {
      id: `interest-${Date.now()}`,
      source: '',
      nominalAmount: 0,
      realInterest: 0,
      withholding: 0,
    };
    onInterestChange([...interestIncomes, newInterest]);
  };

  const handleRemoveInterest = (id: string) => {
    onInterestChange(interestIncomes.filter((i) => i.id !== id));
  };

  const handleUpdateInterest = (
    id: string,
    field: keyof InterestIncome,
    value: any
  ) => {
    onInterestChange(
      interestIncomes.map((i) =>
        i.id === id ? { ...i, [field]: value } : i
      )
    );
  };

  const interestTotal = interestIncomes.reduce((sum, i) => sum + (i.realInterest || 0), 0);

  // ==================== RENDER ====================

  return (
    <div className="form-sections">
      {/* Ingresos Profesionales */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedProfessional(!expandedProfessional)}>
          <div className="section-title">
            <h3>👔 Ingresos por Honorarios / Actividad Empresarial</h3>
            <p className="subtitle">Ingresos independientes o de negocios propios</p>
          </div>
          {expandedProfessional ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedProfessional && (
          <div className="section-content">
            {professionalIncomes.length === 0 ? (
              <div className="empty-state">
                <p>No tienes ingresos profesionales registrados.</p>
                <button onClick={handleAddProfessional} className="btn-primary">
                  <FiPlus /> Agregar Ingresos Profesionales
                </button>
              </div>
            ) : (
              <>
                {professionalIncomes.map((prof, index) => (
                  <div key={prof.id} className="form-item">
                    <div className="form-item-header">
                      <h4>Actividad Profesional #{index + 1}</h4>
                      <button
                        onClick={() => handleRemoveProfessional(prof.id)}
                        className="btn-delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Descripción de Actividad *</label>
                        <input
                          type="text"
                          placeholder="Ej: Consultoría de IT, Venta de servicios, etc."
                          value={prof.description}
                          onChange={(e) =>
                            handleUpdateProfessional(prof.id, 'description', e.target.value)
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Ingresos Cobrados *</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={prof.revenue || ''}
                          onChange={(e) =>
                            handleUpdateProfessional(prof.id, 'revenue', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                      </div>

                      <div className="form-group">
                        <label>Gastos Autorizados</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={prof.expenses || ''}
                          onChange={(e) =>
                            handleUpdateProfessional(prof.id, 'expenses', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                        <small>Gastos indispensables para la actividad</small>
                      </div>

                      <div className="form-group">
                        <label>Pagos Provisionales de ISR</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={prof.provisionalPayments || ''}
                          onChange={(e) =>
                            handleUpdateProfessional(prof.id, 'provisionalPayments', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="50"
                        />
                        <small>ISR pagado trimestralmente</small>
                      </div>
                    </div>

                    <div className="summary-box small">
                      <div className="summary-row">
                        <span>Utilidad Fiscal:</span>
                        <strong>
                          ${(prof.revenue - prof.expenses).toLocaleString('es-MX', {
                            minimumFractionDigits: 2,
                          })}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}

                <button onClick={handleAddProfessional} className="btn-secondary">
                  <FiPlus /> Agregar otra Actividad
                </button>
              </>
            )}

            {professionalIncomes.length > 0 && (
              <div className="summary-box">
                <h4>Total Ingresos Profesionales (Netos)</h4>
                <div className="summary-row">
                  <span>Utilidad Total:</span>
                  <strong>${professionalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ingresos por Arrendamiento */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedRental(!expandedRental)}>
          <div className="section-title">
            <h3>🏠 Ingresos por Arrendamiento</h3>
            <p className="subtitle">Ingresos de rentas de propiedades</p>
          </div>
          {expandedRental ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedRental && (
          <div className="section-content">
            {rentalIncomes.length === 0 ? (
              <div className="empty-state">
                <p>No tienes ingresos por arrendamiento registrados.</p>
                <button onClick={handleAddRental} className="btn-primary">
                  <FiPlus /> Agregar Propiedad en Arrendamiento
                </button>
              </div>
            ) : (
              <>
                {rentalIncomes.map((rental, index) => (
                  <div key={rental.id} className="form-item">
                    <div className="form-item-header">
                      <h4>Propiedad #{index + 1}</h4>
                      <button
                        onClick={() => handleRemoveRental(rental.id)}
                        className="btn-delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Descripción de Propiedad</label>
                        <input
                          type="text"
                          placeholder="Ej: Apartamento en Polanco"
                          value={rental.propertyDescription}
                          onChange={(e) =>
                            handleUpdateRental(rental.id, 'propertyDescription', e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Total de Rentas Cobradas</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={rental.totalRents || ''}
                          onChange={(e) =>
                            handleUpdateRental(rental.id, 'totalRents', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                      </div>

                      <div className="form-group">
                        <label>Deducciones Autorizadas</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={rental.authorizedDeductions || ''}
                          onChange={(e) =>
                            handleUpdateRental(rental.id, 'authorizedDeductions', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                        <small>Predial, mantenimiento, seguros, etc.</small>
                      </div>

                      <div className="form-group">
                        <label>Pagos Provisionales de ISR</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={rental.provisionalPayments || ''}
                          onChange={(e) =>
                            handleUpdateRental(rental.id, 'provisionalPayments', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="50"
                        />
                      </div>
                    </div>

                    <div className="summary-box small">
                      <div className="summary-row">
                        <span>Renta Neta:</span>
                        <strong>
                          ${(rental.totalRents - rental.authorizedDeductions).toLocaleString('es-MX', {
                            minimumFractionDigits: 2,
                          })}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}

                <button onClick={handleAddRental} className="btn-secondary">
                  <FiPlus /> Agregar otra Propiedad
                </button>
              </>
            )}

            {rentalIncomes.length > 0 && (
              <div className="summary-box">
                <h4>Total Ingresos por Arrendamiento (Netos)</h4>
                <div className="summary-row">
                  <span>Renta Neta Total:</span>
                  <strong>${rentalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ingresos por Intereses */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedInterest(!expandedInterest)}>
          <div className="section-title">
            <h3>💰 Ingresos por Intereses / Dividendos</h3>
            <p className="subtitle">Intereses de inversiones y cuentas de ahorro</p>
          </div>
          {expandedInterest ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedInterest && (
          <div className="section-content">
            {interestIncomes.length === 0 ? (
              <div className="empty-state">
                <p>No tienes ingresos por intereses registrados.</p>
                <button onClick={handleAddInterest} className="btn-primary">
                  <FiPlus /> Agregar Ingreso por Interés
                </button>
              </div>
            ) : (
              <>
                {interestIncomes.map((interest, index) => (
                  <div key={interest.id} className="form-item">
                    <div className="form-item-header">
                      <h4>Inversión #{index + 1}</h4>
                      <button
                        onClick={() => handleRemoveInterest(interest.id)}
                        className="btn-delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Fuente de Interés</label>
                        <input
                          type="text"
                          placeholder="Ej: Cuenta de ahorros, CETES, etc."
                          value={interest.source}
                          onChange={(e) =>
                            handleUpdateInterest(interest.id, 'source', e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Monto Nominal</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={interest.nominalAmount || ''}
                          onChange={(e) =>
                            handleUpdateInterest(interest.id, 'nominalAmount', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                      </div>

                      <div className="form-group">
                        <label>Interés Real Acumulable</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={interest.realInterest || ''}
                          onChange={(e) =>
                            handleUpdateInterest(interest.id, 'realInterest', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                        <small>Después del ajuste por inflación</small>
                      </div>

                      <div className="form-group">
                        <label>ISR Retenido</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={interest.withholding || ''}
                          onChange={(e) =>
                            handleUpdateInterest(interest.id, 'withholding', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="50"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button onClick={handleAddInterest} className="btn-secondary">
                  <FiPlus /> Agregar otro Interés
                </button>
              </>
            )}

            {interestIncomes.length > 0 && (
              <div className="summary-box">
                <h4>Total Ingresos por Intereses</h4>
                <div className="summary-row">
                  <span>Interés Real Acumulable:</span>
                  <strong>${interestTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
