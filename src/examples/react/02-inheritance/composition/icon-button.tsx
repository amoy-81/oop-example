import type { FC, ReactNode } from "react";
import { Button, type ButtonProps } from "./button";

export type IconButtonProps = ButtonProps & {
  startIcon: ReactNode;
  endIcon: ReactNode;
};

export const IconButton: FC<IconButtonProps> = ({
  children,
  startIcon,
  endIcon,
  ...props
}) => {
  return (
    <Button {...props}>
      {startIcon}
      {children}
      {endIcon}
    </Button>
  );
};
