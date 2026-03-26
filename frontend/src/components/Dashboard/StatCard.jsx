function StatCard({ title, value, subtitle }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="card shadow-sm border-0 h-100">
        <div className="card-body">
          <h6 className="text-muted mb-2">{title}</h6>
          <h2 className="fw-bold mb-1">{value}</h2>
          {subtitle && <small className="text-secondary">{subtitle}</small>}
        </div>
      </div>
    </div>
  );
}

export default StatCard;