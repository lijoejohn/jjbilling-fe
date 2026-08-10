import { clsx } from "clsx";

export const Input = (
  props: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >
) => {
  return (
    <input
      type="text"
      id="app-password"
      placeholder=""
      className={clsx(
        "border",
        "border-gray-300sm:text-sm",
        "rounded-lg",
        "focus:ring-primary-600",
        "focus:border-primary-600",
        "block",
        "w-full",
        "p-2.5",
        "h-4",
        "bg-gray-700",
        "border-gray-600",
        "placeholder-gray-400",
        "text-white",
        "focus:ring-blue-500",
        "focus:border-blue-500"
      )}
      {...props}
    />
  );
};

export const InputNote = (
  props: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  >
) => {
  return (
    <textarea
      type="text"
      id="app-password"
      placeholder=""
      className={clsx(
        "border",
        "border-gray-300sm:text-sm",
        "rounded-lg",
        "focus:ring-primary-600",
        "focus:border-primary-600",
        "block",
        "w-full",
        "p-2.5",
        "h-10",
        "bg-gray-700",
        "border-gray-600",
        "placeholder-gray-400",
        "text-white",
        "focus:ring-blue-500",
        "focus:border-blue-500"
      )}
      {...props}
    />
  );
};

export const InputSmall = (
  props: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >
) => {
  return (
    <input
      type="text"
      id="app-password"
      placeholder=""
      className={clsx(
        "border",
        "border-gray-300sm:text-sm",
        "rounded-lg",
        "focus:ring-primary-600",
        "focus:border-primary-600",
        "block",
        "w-full",
        " max-w-[100px]",
        "h-4",
        "p-2.5",
        "bg-gray-700",
        "border-gray-600",
        "placeholder-gray-400",
        "text-white",
        "focus:ring-blue-500",
        "focus:border-blue-500"
      )}
      {...props}
    />
  );
};
