import { clsx } from "clsx";

type Props = {
  text: string;
  value: string;
}[];
export const DropDown = (
  props: React.DetailedHTMLProps<
    React.SelectHTMLAttributes<HTMLSelectElement>,
    HTMLSelectElement
  > & { data: Props; callback: (value: string) => void }
) => {
  const handleChange = (e: any) => {
    props.callback(e.target.value);
  };
  return (
    <select
      name="Godown"
      id="languages"
      className={clsx(
        "border",
        "border-gray-300sm:text-sm",
        "rounded-lg",
        "focus:ring-primary-600",
        "focus:border-primary-600",
        "w-full",
        "h-6",
        "bg-gray-700",
        "border-gray-600",
        "placeholder-gray-400",
        "text-white",
        "focus:ring-blue-500",
        "focus:border-blue-500"
      )}
      onChange={handleChange}
    >
      {props.data.map((item) => {
        return (
          <option key={item.value} value={item.value}>
            {item.text}
          </option>
        );
      })}
    </select>
  );
};
