import { Text, type TextProps } from "react-native";

export type ThemedTextProps = TextProps & {
  type?:
    | "default"
    | "title"
    | "small"
    | "smallBold"
    | "subtitle"
    | "link"
    | "linkPrimary"
    | "code";
};

export function ThemedText({
  style,
  className = "",
  type = "default",
  ...rest
}: ThemedTextProps & { className?: string }) {
  let typeClasses = "";

  switch (type) {
    case "small":
      typeClasses = "text-sm font-medium leading-5";
      break;
    case "smallBold":
      typeClasses = "text-sm font-bold leading-5";
      break;
    case "title":
      typeClasses = "text-5xl font-semibold leading-[52px]";
      break;
    case "subtitle":
      typeClasses = "text-3xl font-semibold leading-11";
      break;
    case "link":
      typeClasses = "text-sm leading-[30px]";
      break;
    case "linkPrimary":
      typeClasses = "text-sm leading-[30px] text-blue-500";
      break;
    case "code":
      typeClasses = "font-mono text-xs font-medium";
      break;
    case "default":
    default:
      typeClasses = "text-base font-medium leading-6";
      break;
  }

  const defaultColors = className.includes("text-")
    ? ""
    : "text-gray-900 dark:text-gray-100";

  return (
    <Text
      className={`${typeClasses} ${defaultColors} ${className}`}
      style={style}
      {...rest}
    />
  );
}
