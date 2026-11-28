interface InputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}

export default function Input({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  error = "",
}: InputProps) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-gray-700">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded border bg-white px-3 py-2 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <span className="mt-1 block text-red-600">{error}</span>}
    </label>
  );
  // onChange: kutuya yazılan yeni metni üst bileşene verir
}