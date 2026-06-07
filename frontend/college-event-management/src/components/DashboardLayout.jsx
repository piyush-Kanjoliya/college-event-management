import RetroNav from "./RetroNav";

const DashboardLayout = ({ title, children, subtitle }) => (
  <div className="retro-page">
    <RetroNav />
    <div className="retro-page-header">
      <div className="retro-inner">
        <h1 className="retro-display">{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
    <div className="retro-inner retro-content">{children}</div>
  </div>
);

export default DashboardLayout;
