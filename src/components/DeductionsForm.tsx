/**
 * COMPONENTE: Formulario de Deducciones Personales
 * Captura todas las deducciones permitidas: médicas, funerarias, educativas, etc.
 */

import React, { useState } from 'react';
import type {
  PersonalDeductions,
  MedicalDeduction,
  TuitionDeduction,
  DonationDeduction,
} from '../types/index';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { TUITION_LIMITS } from '../utils/constants';

interface DeductionsFormProps {
  deductions: PersonalDeductions;
  totalIncome: number;
  onChange: (deductions: PersonalDeductions) => void;
}

export const DeductionsForm: React.FC<DeductionsFormProps> = ({
  deductions,
  totalIncome,
  onChange,
}) => {
  const [expandedMedical, setExpandedMedical] = useState(true);
  const [expandedTuition, setExpandedTuition] = useState(true);
  const [expandedOther, setExpandedOther] = useState(true);

  const deductionLimit = Math.min(totalIncome * 0.15, 37844.4 * 5);

  // ==================== GASTOS MÉDICOS ====================

  const handleAddMedical = () => {
    const newMedical: MedicalDeduction = {
      id: `med-${Date.now()}`,
      type: 'medical',
      description: '',
      amount: 0,
    };
    onChange({
      ...deductions,
      medical: [...deductions.medical, newMedical],
    });
  };

  const handleRemoveMedical = (id: string) => {
    onChange({
      ...deductions,
      medical: deductions.medical.filter((m) => m.id !== id),
    });
  };

  const handleUpdateMedical = (
    id: string,
    field: string,
    value: any
  ) => {
    onChange({
      ...deductions,
      medical: deductions.medical.map((m) =>
        m.id === id ? { ...m, [field]: value } : m
      ),
    });
  };

  const medicalTotal = deductions.medical.reduce((sum, m) => sum + (m.amount || 0), 0);

  // ==================== COLEGIATURAS ====================

  const handleAddTuition = () => {
    const newTuition: TuitionDeduction = {
      id: `tuition-${Date.now()}`,
      educationLevel: 'primary',
      schoolName: '',
      amount: 0,
    };
    onChange({
      ...deductions,
      tuition: [...deductions.tuition, newTuition],
    });
  };

  const handleRemoveTuition = (id: string) => {
    onChange({
      ...deductions,
      tuition: deductions.tuition.filter((t) => t.id !== id),
    });
  };

  const handleUpdateTuition = (
    id: string,
    field: string,
    value: any
  ) => {
    onChange({
      ...deductions,
      tuition: deductions.tuition.map((t) =>
        t.id === id ? { ...t, [field]: value } : t
      ),
    });
  };

  const tuitionTotal = deductions.tuition.reduce((sum, t) => {
    const limit = TUITION_LIMITS[t.educationLevel] || 0;
    return sum + Math.min(t.amount || 0, limit);
  }, 0);

  // ==================== DONATIVOS ====================

  const handleAddDonation = () => {
    const newDonation: DonationDeduction = {
      id: `donation-${Date.now()}`,
      organizationName: '',
      amount: 0,
    };
    onChange({
      ...deductions,
      donations: [...deductions.donations, newDonation],
    });
  };

  const handleRemoveDonation = (id: string) => {
    onChange({
      ...deductions,
      donations: deductions.donations.filter((d) => d.id !== id),
    });
  };

  const handleUpdateDonation = (
    id: string,
    field: string,
    value: any
  ) => {
    onChange({
      ...deductions,
      donations: deductions.donations.map((d) =>
        d.id === id ? { ...d, [field]: value } : d
      ),
    });
  };

  const donationTotal = deductions.donations.reduce((sum, d) => sum + (d.amount || 0), 0);

  // ==================== OTROS DEDUCTIBLES ====================

  const handleUpdateOther = (field: string, value: number) => {
    onChange({
      ...deductions,
      [field]: { ...deductions[field as keyof PersonalDeductions], amount: value } as any,
    });
  };

  const totalDeductions =
    medicalTotal + deductions.funeral.amount + tuitionTotal + donationTotal +
    deductions.afforeContribution.amount + deductions.mortgageInterest.amount +
    deductions.healthInsurance.amount;

  const isDeductionCapApplied = totalDeductions > deductionLimit;

  // ==================== RENDER ====================

  return (
    <div className="form-sections">
      {/* Gastos Médicos */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedMedical(!expandedMedical)}>
          <div className="section-title">
            <h3>⚕️ Gastos Médicos, Dentales y Hospitalarios</h3>
            <p className="subtitle">Facturas de atención médica, dental e internación</p>
          </div>
          {expandedMedical ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedMedical && (
          <div className="section-content">
            {deductions.medical.length === 0 ? (
              <div className="empty-state">
                <p>No tienes gastos médicos registrados.</p>
                <button onClick={handleAddMedical} className="btn-primary">
                  <FiPlus /> Agregar Gasto Médico
                </button>
              </div>
            ) : (
              <>
                {deductions.medical.map((medical, index) => (
                  <div key={medical.id} className="form-item">
                    <div className="form-item-header">
                      <h4>Gasto Médico #{index + 1}</h4>
                      <button
                        onClick={() => handleRemoveMedical(medical.id)}
                        className="btn-delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Tipo de Gasto</label>
                        <select
                          value={medical.type}
                          onChange={(e) =>
                            handleUpdateMedical(medical.id, 'type', e.target.value)
                          }
                        >
                          <option value="medical">Médico</option>
                          <option value="dental">Dental</option>
                          <option value="hospital">Hospitalario</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Descripción</label>
                        <input
                          type="text"
                          placeholder="Ej: Consulta cardiología"
                          value={medical.description}
                          onChange={(e) =>
                            handleUpdateMedical(medical.id, 'description', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Monto</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={medical.amount || ''}
                          onChange={(e) =>
                            handleUpdateMedical(medical.id, 'amount', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button onClick={handleAddMedical} className="btn-secondary">
                  <FiPlus /> Agregar otro Gasto Médico
                </button>
              </>
            )}

            {deductions.medical.length > 0 && (
              <div className="summary-box small">
                <div className="summary-row">
                  <span>Total Gastos Médicos:</span>
                  <strong>${medicalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Gastos Funerarios */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-title">
            <h3>⚰️ Gastos Funerarios</h3>
          </div>
        </div>

        <div className="section-content">
          <div className="form-item">
            <div className="form-row">
              <div className="form-group">
                <label>Monto Total de Gastos Funerarios</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={deductions.funeral.amount || ''}
                  onChange={(e) =>
                    onChange({
                      ...deductions,
                      funeral: { amount: parseFloat(e.target.value) || 0 },
                    })
                  }
                  min="0"
                  step="100"
                />
                <small>Gastos directamente relacionados con funeral</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colegiaturas */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedTuition(!expandedTuition)}>
          <div className="section-title">
            <h3>🎓 Colegiaturas</h3>
            <p className="subtitle">Gastos de educación (con límites por nivel)</p>
          </div>
          {expandedTuition ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedTuition && (
          <div className="section-content">
            {deductions.tuition.length === 0 ? (
              <div className="empty-state">
                <p>No tienes colegiaturas registradas.</p>
                <button onClick={handleAddTuition} className="btn-primary">
                  <FiPlus /> Agregar Colegiatura
                </button>
              </div>
            ) : (
              <>
                {deductions.tuition.map((tuition, index) => {
                  const limit = TUITION_LIMITS[tuition.educationLevel] || 0;
                  const exceeds = (tuition.amount || 0) > limit;

                  return (
                    <div key={tuition.id} className="form-item">
                      <div className="form-item-header">
                        <h4>Colegiatura #{index + 1}</h4>
                        <button
                          onClick={() => handleRemoveTuition(tuition.id)}
                          className="btn-delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Nivel Educativo</label>
                          <select
                            value={tuition.educationLevel}
                            onChange={(e) =>
                              handleUpdateTuition(tuition.id, 'educationLevel', e.target.value)
                            }
                          >
                            <option value="preschool">Preescolar</option>
                            <option value="primary">Primaria</option>
                            <option value="secondary">Secundaria</option>
                            <option value="high_school">Preparatoria</option>
                            <option value="college">Licenciatura</option>
                            <option value="postgraduate">Posgrado</option>
                          </select>
                        </div>

                        <div className="form-group">
                          <label>Nombre de la Institución</label>
                          <input
                            type="text"
                            placeholder="Escuela/Universidad"
                            value={tuition.schoolName}
                            onChange={(e) =>
                              handleUpdateTuition(tuition.id, 'schoolName', e.target.value)
                            }
                          />
                        </div>

                        <div className="form-group">
                          <label>Monto Pagado</label>
                          <input
                            type="number"
                            placeholder="0.00"
                            value={tuition.amount || ''}
                            onChange={(e) =>
                              handleUpdateTuition(tuition.id, 'amount', parseFloat(e.target.value) || 0)
                            }
                            min="0"
                            step="100"
                          />
                          {exceeds && (
                            <small className="warning">
                              Excede límite de ${limit.toLocaleString()}
                            </small>
                          )}
                          <small>
                            Límite: ${limit.toLocaleString('es-MX', {
                              minimumFractionDigits: 2,
                            })}
                          </small>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <button onClick={handleAddTuition} className="btn-secondary">
                  <FiPlus /> Agregar otra Colegiatura
                </button>
              </>
            )}

            {deductions.tuition.length > 0 && (
              <div className="summary-box small">
                <div className="summary-row">
                  <span>Total Colegiaturas (aplicado):</span>
                  <strong>${tuitionTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Donativos */}
      <div className="form-section">
        <div className="section-header" onClick={() => setExpandedOther(!expandedOther)}>
          <div className="section-title">
            <h3>💝 Donativos a Donatarias Autorizadas</h3>
            <p className="subtitle">Contribuciones a organizaciones reconocidas por SAT</p>
          </div>
          {expandedOther ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
        </div>

        {expandedOther && (
          <div className="section-content">
            {deductions.donations.length === 0 ? (
              <div className="empty-state">
                <p>No tienes donativos registrados.</p>
                <button onClick={handleAddDonation} className="btn-primary">
                  <FiPlus /> Agregar Donativo
                </button>
              </div>
            ) : (
              <>
                {deductions.donations.map((donation, index) => (
                  <div key={donation.id} className="form-item">
                    <div className="form-item-header">
                      <h4>Donativo #{index + 1}</h4>
                      <button
                        onClick={() => handleRemoveDonation(donation.id)}
                        className="btn-delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Organización Donada</label>
                        <input
                          type="text"
                          placeholder="Ej: Cruz Roja, Unicef, etc."
                          value={donation.organizationName}
                          onChange={(e) =>
                            handleUpdateDonation(donation.id, 'organizationName', e.target.value)
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Monto</label>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={donation.amount || ''}
                          onChange={(e) =>
                            handleUpdateDonation(donation.id, 'amount', parseFloat(e.target.value) || 0)
                          }
                          min="0"
                          step="100"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button onClick={handleAddDonation} className="btn-secondary">
                  <FiPlus /> Agregar otro Donativo
                </button>
              </>
            )}

            {deductions.donations.length > 0 && (
              <div className="summary-box small">
                <div className="summary-row">
                  <span>Total Donativos:</span>
                  <strong>${donationTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
                </div>
              </div>
            )}

            {/* Otras Deducciones Simples */}
            <div className="form-item" style={{ marginTop: '20px', borderTop: '1px solid #e0e0e0', paddingTop: '20px' }}>
              <h4>Otras Deducciones</h4>

              <div className="form-row">
                <div className="form-group">
                  <label>Aportaciones al SAR/Afore</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={deductions.afforeContribution.amount || ''}
                    onChange={(e) =>
                      handleUpdateOther('afforeContribution', parseFloat(e.target.value) || 0)
                    }
                    min="0"
                    step="100"
                  />
                </div>

                <div className="form-group">
                  <label>Intereses Hipotecarios Reales</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={deductions.mortgageInterest.amount || ''}
                    onChange={(e) =>
                      handleUpdateOther('mortgageInterest', parseFloat(e.target.value) || 0)
                    }
                    min="0"
                    step="100"
                  />
                </div>

                <div className="form-group">
                  <label>Primas de Seguros Médicos</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={deductions.healthInsurance.amount || ''}
                    onChange={(e) =>
                      handleUpdateOther('healthInsurance', parseFloat(e.target.value) || 0)
                    }
                    min="0"
                    step="100"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resumen de Deducciones */}
      <div className="deduction-summary">
        <h4>Resumen de Deducciones Personales</h4>
        <div className="summary-box">
          <div className="summary-row">
            <span>Gastos Médicos:</span>
            <span>${medicalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Gastos Funerarios:</span>
            <span>${deductions.funeral.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Colegiaturas:</span>
            <span>${tuitionTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Donativos:</span>
            <span>${donationTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Aportaciones SAR/Afore:</span>
            <span>${deductions.afforeContribution.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Intereses Hipotecarios:</span>
            <span>${deductions.mortgageInterest.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="summary-row">
            <span>Seguros Médicos:</span>
            <span>${deductions.healthInsurance.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
          </div>

          <hr />

          <div className="summary-row highlight">
            <span>Total Deducciones Antes de Límite:</span>
            <strong>${totalDeductions.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
          </div>

          <div className="summary-row highlight" style={{ background: isDeductionCapApplied ? '#fff3cd' : 'transparent' }}>
            <span>Límite Permitido (15% o 5 UMAs):</span>
            <strong>${deductionLimit.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
          </div>

          {isDeductionCapApplied && (
            <div className="alert alert-warning">
              ⚠️ Se aplicará el límite máximo permitido. Se reducirán tus deducciones.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
