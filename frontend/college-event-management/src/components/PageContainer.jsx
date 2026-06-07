/**
 * Full-width page wrapper — always 100% of viewport.
 */
export const PageShell = ({ children, className = "" }) => (
  <div
    className={className}
    style={{ width: "100%", maxWidth: "100%", margin: 0, padding: 0 }}
  >
    {children}
  </div>
);

/**
 * Content area with responsive horizontal padding only — NO max-width cap.
 * Content stretches to fill the entire screen.
 */
export const PageContainer = ({ children, className = "", style = {} }) => (
  <div
    className={className}
    style={{
      width: "100%",
      maxWidth: "100%",
      marginLeft: "auto",
      marginRight: "auto",
      paddingLeft: "clamp(1rem, 3vw, 2.5rem)",
      paddingRight: "clamp(1rem, 3vw, 2.5rem)",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

export default PageContainer;
