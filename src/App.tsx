/**
 * APLICACIÓN PRINCIPAL - SaldoUp
 * Herramienta de Declaración Anual de ISR para Persona Física en México
 */

import { Wizard } from './components/Wizard';
import './styles/App.css';

function App() {
  return (
    <div className="app-root">
      <div className="app-container">
        <div className="app-header">
          <h1>💰 SaldoUp</h1>
          <p>Herramienta de Declaración Anual de ISR para Persona Física</p>
        </div>
        <Wizard />
      </div>
    </div>
  );
}

export default App;
