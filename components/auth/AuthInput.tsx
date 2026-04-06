import type { InputHTMLAttributes } from "react";

type AuthInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const AuthInput = ({ label, id, className, ...props }: AuthInputProps) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-sm font-medium text-black dark:text-zinc-50"
      >
        {label}
      </label>
      <input
        id={id}
        className={`h-11 w-full rounded-xl border border-black/[.12] bg-white px-3 text-sm text-black outline-none ring-0 focus:border-black/30 dark:border-white/[.2] dark:bg-black dark:text-zinc-50${className ? ` ${className}` : ""}`}
        {...props}
      />
    </div>
  );
};

export default AuthInput;
