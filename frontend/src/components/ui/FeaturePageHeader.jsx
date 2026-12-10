const FeaturePageHeader = ({ icon: Icon, eyebrow, title, description }) => (
  <header className="feature-page-header">
    <div className="feature-page-icon" aria-hidden="true">
      <Icon className="h-5 w-5" />
    </div>
    <div className="min-w-0">
      <p className="feature-page-eyebrow">{eyebrow}</p>
      <h1 className="feature-page-title">{title}</h1>
      <p className="feature-page-description">{description}</p>
    </div>
  </header>
);

export default FeaturePageHeader;
