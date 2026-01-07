type InputProps = {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ label, error, ...props }: InputProps) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <label>{label}</label>
      <input {...props} style={{ padding: 8, border: "1px solid #ccc" }} />
      {error && <small style={{ color: "red" }}>{error}</small>}
    </div>
  );
}
