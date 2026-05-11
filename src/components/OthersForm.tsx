/**
 * COMPONENTE: Formulario de Datos Adicionales
 * Captura información de: pérdidas fiscales, créditos, CLABE
 */

import React, { useState } from 'react';
import type { OtherItems } from '../types/index';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface OthersFormProps {
  otherItems: OtherItems;
  onChange: (items: OtherItems) => void;
}

export const OthersForm: React.FC<OthersFormProps> = ({ otherItems, onChange }) => {
  const [expanded, setExpanded] = useState(true);

  const handleUpdateNumber = (field: 'priorYearLosses' | 'taxCredits', value: number) => {
    onChange({
      ...otherItems,
      [field]: value,
    });
  };

  const handleUpdateString = (field: 'clabeForRefund', value: string | undefined) => {
    onChange({
      ...otherItems,
      [field]: value,
    });
  };

  return (
    <div className="form-section">
      <div className="section-header" onClick={() => setExpanded(!expanded)}>
        <div className="section-title">
          <h3>📋 Otros Datos y Estímulos</h3>
          <p className="subtitle">Pérdidas fiscales, créditos, datos bancarios</p>
        </div>
        {expanded ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
      </div>

      {expanded && (
        <div className="section-content">
          <div className="form-item">
            <div className="form-row">
              <div className="form-group">
                <label>Pérdidas Fiscales de Años Anteriores</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={otherItems.priorYearLosses || ''}
                  onChange={(e) =>
                    handleUpdateNumber('priorYearLosses', parseFloat(e.target.value) || 0)
                  }
                  min="0"
                  step="100"
                />
                <small>
                  Pérdidas que puedes compensar en este ejercicio. El SAT solo permite
                  compensar hasta el 100% de ingresos acumulables.
                </small>
              </div>

              <div className="form-group">
                <label>Créditos Fiscales Disponibles</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={otherItems.taxCredits || ''}
                  onChange={(e) => handleUpdateNumber('taxCredits', parseFloat(e.target.value) || 0)}
                  min="0"
                  step="100"
                />
                <small>
                  Créditos por pagos anticipados, retenciones en el extranjero, etc.
                </small>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>CLABE para Recibir Devoluciones (Opcional)</label>
                <input
                  type="text"
                  placeholder="00000000000000000000"
                  value={otherItems.clabeForRefund || ''}
                  onChange={(e) => handleUpdateString('clabeForRefund', e.target.value)}
                  maxLength={18}
                />
                <small>
                  Número de cuenta bancaria (CLABE de 18 dígitos). Requerido si tienes
                  saldo a favor.
                </small>
              </div>
            </div>

            <div className="info-box">
              <h4>ℹ️ Información sobre CLABE</h4>
              <p>
                La <strong>Clave Bancaria Estandarizada (CLABE)</strong> es un número de 18
                dígitos que identifica tu cuenta bancaria en México. Se utiliza para transferencias
                y devoluciones de impuestos.
              </p>
              <p>
                Puedes encontrar tu CLABE en tu estado de cuenta bancario, o solicitarlo
                a tu banco.
              </p>
              <p>
                <strong>Formato:</strong> 3 dígitos (banco) + 3 dígitos (sucursal) + 11
                dígitos (cuenta) + 1 dígito (control)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
