import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent shadow-sm hover:shadow-md hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98]",
  secondary:
    "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]",
  ghost:
    "bg-transparent text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-900",
  student:
    "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-sm hover:from-indigo-500 hover:to-violet-500 active:scale-[0.98]",
  studentSoft:
    "bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100 active:scale-[0.98]",
  organizer:
    "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent shadow-sm hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98]",
  organizerSoft:
    "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100 active:scale-[0.98]",
  admin:
    "bg-gradient-to-r from-red-600 to-rose-600 text-white border-transparent shadow-sm hover:from-red-500 hover:to-rose-500 active:scale-[0.98]",
  adminSoft:
    "bg-red-50 text-red-700 border-red-100 hover:bg-red-100 active:scale-[0.98]",
  danger:
    "bg-red-50 text-red-600 border-red-100 hover:bg-red-100 active:scale-[0.98]",
  dark:
    "bg-slate-800 text-white border-slate-800 hover:bg-slate-700 active:scale-[0.98]",
  outline:
    "bg-white text-slate-700 border-slate-200 hover:border-blue-500 hover:text-blue-600 active:scale-[0.98]",
};

const sizes = {
  sm: "min-h-[36px] px-3 py-2 text-xs",
  md: "min-h-[44px] px-4 py-2.5 text-sm",
  lg: "min-h-[52px] px-6 py-3 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold leading-snug text-center whitespace-normal break-words rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none box-border";

const Button = ({
  to,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) => {
  const classes = `${base} ${sizes[size]} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
