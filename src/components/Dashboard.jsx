import React from 'react';

const SummaryCard = ({ title, value, change, icon, color }) => (
  <div className={`summary-card ${color}`}>
    <div className="summary-info">
      <p className="summary-title">{title}</p>
      <h3 className="summary-value">{value}</h3>
      <p className="summary-change">{change}</p>
    </div>
    <div className="summary-icon"><span>{icon}</span></div>
  </div>
);

const NavCard = ({ title, description, icon, onClick }) => (
  <div className="nav-card" onClick={onClick}>
    <div className="nav-icon"><span>{icon}</span></div>
    <h4 className="nav-title">{title}</h4>
    <p className="nav-description">{description}</p>
  </div>
);

function Dashboard({ productosCount, usuariosCount, inventarioTotal }) {
  return (
    <div className="dashboard-content">
      <div className="summary-grid">
       
        <SummaryCard
          title="Productos"
          value={productosCount}
          change={`Inventario actual: ${inventarioTotal} unidades`}
          icon="📦"
          color="green"
        />
        <SummaryCard
          title="Usuarios"
          value={usuariosCount}
          change="Usuarios registrados"
          icon="👥"
          color="orange"
        />
      </div>
      <div className="nav-grid">
        <NavCard
          title="Órdenes"
          description="Gestión y seguimiento de todas las órdenes de compra."
          icon="📋"
          onClick={() => alert('Navegando a Órdenes...')}
        />
        <NavCard
          title="Reportes"
          description="Generación de informes detallados sobre las operaciones."
          icon="📊"
          onClick={() => alert('Navegando a Reportes...')}
        />
      </div>
    </div>
  );
}

export default Dashboard;