import { Link } from "react-router-dom";
import RetroNav from "./RetroNav";

const RetroLayout = ({ title, subtitle, children, backTo, backLabel = "← Back" }) => (
  <div className="retro-page">
    <RetroNav />
    {(title || subtitle || backTo) && (
      <div className="retro-page-header">
        <div className="retro-inner">
          {backTo && (
            <Link to={backTo} className="retro-back" style={{ marginBottom: title || subtitle ? "0.75rem" : 0 }}>
              {backLabel}
            </Link>
          )}
          {title && <h1 className="retro-display">{title}</h1>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    )}
    <div className="retro-inner retro-content">{children}</div>
  </div>
);

export default RetroLayout;
