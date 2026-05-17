export default function Header() {
  return (
    <div className="header">
      <div className="header-content">
        <div className="header-copy">
          <span className="header-eyebrow">Rock Art AI Studio</span>
          <h1>Generador de arte rupestre</h1>
          <p>
            Explora generacion individual, lotes de imagenes y restauracion de
            pictogramas desde una interfaz mas clara, manteniendo la conexion
            con el backend existente.
          </p>
        </div>

        <div className="header-badge">
          <span className="header-badge-label">Flujo activo</span>
          <span className="header-badge-value">Generar y restaurar</span>
          <small>La logica de integracion se conserva sin cambios.</small>
        </div>
      </div>
    </div>
  );
}
