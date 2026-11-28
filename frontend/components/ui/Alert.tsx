interface AlertProps {
  type: "error" | "info";
  message: string;
}

export default function Alert({ type, message }: AlertProps) {
  const colors =
    type === "error"
      ? "border-red-300 bg-red-50 text-red-700"
      : "border-blue-200 bg-blue-50 text-blue-700";

  return <div className={`rounded border p-4 text-sm ${colors}`}>{message}</div>;
}