function ProviderCard({ name }) {
  return (
    <div className="provider-card">
      <div className="provider-image"></div>
      <p className="provider-name">{name}</p>
    </div>
  );
}

export default ProviderCard;
