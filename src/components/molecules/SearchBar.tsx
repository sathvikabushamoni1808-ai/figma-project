import Input from "../atoms/Input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <Input
      value={value}
      placeholder="Search business..."
      onChange={onChange}
    />
  );
}

export default SearchBar;