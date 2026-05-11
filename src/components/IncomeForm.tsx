/**
 * COMPONENTE: Formulario de Ingresos por Sueldos
 * Permite capturar ingresos de uno o más empleadores
 */

import React, { useState } from 'react';
import type { SalaryIncome } from '../types/index';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface IncomeFormProps {
  salaries: SalaryIncome[];
  onChange: (salaries: SalaryIncome[]) => void;
}

export const IncomeForm: React.FC<IncomeFormProps> = ({ salaries, onChange }) => {
  const [expanded, setExpanded] = useState(true);

  const handleAddSalary = () => {
    const newSalary: SalaryIncome = {
      id: `salary-${Date.now()}`,
      employerName: '',
      totalPerceptions: 0,
      withholding: 0,
      employmentSubsidy: 0,
    };
    onChange([...salaries, newSalary]);
  };

  const handleRemoveSalary = (id: string) => {
    onChange(salaries.filter((s) => s.id !== id));
  };

  const handleUpdateSalary = (id: string, field: keyof SalaryIncome, value: any) => {
    onChange(
      salaries.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      )
    );
  };

  const totalPerceptions = salaries.reduce((sum, s) => sum + (s.totalPerceptions || 0), 0);
  const totalWithholding = salaries.reduce((sum, s) => sum + (s.withholding || 0), 0);

  return (
    <div className="form-section">
      <div className="section-header" onClick={() => setExpanded(!expanded)}>
        <div className="section-title">
          <h3>💼 Ingresos por Sueldos y Salarios</h3>
          <p className="subtitle">Captura tus ingresos de uno o más empleadores</p>
        </div>
        {expanded ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
      </div>

      {expanded && (
        <div className="section-content">
          {salaries.length === 0 ? (
            <div className="empty-state">
              <p>No has agregado empleadores aún.</p>
              <button onClick={handleAddSalary} className="btn-primary">
                <FiPlus /> Agregar Empleador
              </button>
            </div>
          ) : (
            <>
              {salaries.map((salary, index) => (
                <div key={salary.id} className="form-item">
                  <div className="form-item-header">
                    <h4>Empleador #{index + 1}</h4>
                    <button
                      onClick={() => handleRemoveSalary(salary.id)}
                      className="btn-delete"
                      title="Eliminar"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Nombre del Empleador *</label>
                      <input
                        type="text"
                        placeholder="Empresa S.A."
                        value={salary.employerName}
                        onChange={(e) =>
                          handleUpdateSalary(salary.id, 'employerName', e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Percepciones Brutas Anuales (Ingresos) *</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={salary.totalPerceptions || ''}
                        onChange={(e) =>
                          handleUpdateSalary(salary.id, 'totalPerceptions', parseFloat(e.target.value) || 0)
                        }
                        min="0"
                        step="100"
                        required
                      />
                      <small>Total de ingresos brutos del año</small>
                    </div>

                    <div className="form-group">
                      <label>ISR Retenido en el Año *</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={salary.withholding || ''}
                        onChange={(e) =>
                          handleUpdateSalary(salary.id, 'withholding', parseFloat(e.target.value) || 0)
                        }
                        min="0"
                        step="100"
                      />
                      <small>ISR retenido por tu empleador (en tu nómina)</small>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Subsidio al Empleo (si aplica)</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={salary.employmentSubsidy || ''}
                        onChange={(e) =>
                          handleUpdateSalary(salary.id, 'employmentSubsidy', parseFloat(e.target.value) || 0)
                        }
                        min="0"
                        step="10"
                      />
                      <small>Beneficio fiscal (generalmente es exento)</small>
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={handleAddSalary} className="btn-secondary">
                <FiPlus /> Agregar otro Empleador
              </button>
            </>
          )}

          {salaries.length > 0 && (
            <div className="summary-box">
              <h4>Resumen de Ingresos por Sueldos</h4>
              <div className="summary-row">
                <span>Percepciones Totales:</span>
                <strong>${totalPerceptions.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
              </div>
              <div className="summary-row">
                <span>ISR Retenido Total:</span>
                <strong>${totalWithholding.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</strong>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
