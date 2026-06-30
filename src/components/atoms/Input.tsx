interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

function Input({
  value,
  onChange,
  placeholder,
}: InputProps) {
  return (
    <input
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        padding: "14px",
        border: "1px solid #ddd",
        borderRadius: "8px 8px 0 0",
        outline: "none",
        fontSize: "15px",
        boxSizing: "border-box",
      }}
    />
  );
}

export default Input;