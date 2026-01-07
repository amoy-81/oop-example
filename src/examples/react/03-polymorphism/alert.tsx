type Variant = "success" | "error" | "warning";

const variantStyles: Record<Variant, string> = {
  success: "border-green-500 text-green-700",
  error: "border-red-500 text-red-700",
  warning: "border-yellow-500 text-yellow-700",
};

type AlertProps = {
  variant: Variant;
  message: string;
};

export function Alert({ variant, message }: AlertProps) {
  return (
    <div className={`border p-3 rounded ${variantStyles[variant]}`}>
      {message}
    </div>
  );
}
