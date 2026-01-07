import type { ComponentProps, FC } from "react";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
};

export const Button: FC<ButtonProps> = ({
  children,
  variant = "primary",
  ...props
}) => {
  return (
    <button className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
};
