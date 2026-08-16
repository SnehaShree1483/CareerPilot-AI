import clsx from "clsx";

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const baseStyles =
    "px-6 py-3 rounded-2xl font-semibold transition-all duration-300 active:scale-95";

  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 text-white hover:scale-105 hover:shadow-xl",

    secondary:
      "bg-white/10 border border-indigo-500 text-indigo-300 hover:bg-indigo-500 hover:text-white",

    outline:
      "border border-gray-400 text-gray-300 hover:border-indigo-500 hover:text-indigo-400",
  };

  return (
    <button
      className={clsx(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;