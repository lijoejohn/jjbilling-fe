import { Icons } from "./icons";
export const Icon = ({
  icon,
  props,
}: {
  icon: string;
  props?: React.HTMLProps<SVGSVGElement>;
}) => {
  const iconData = Icons.filter((items) => {
    return items.key === icon;
  });
  const svgData = iconData[0].svgData;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
      {...props}
    >
      <path {...svgData} />
    </svg>
  );
};
