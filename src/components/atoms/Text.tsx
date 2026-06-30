interface TextProps {
  children: React.ReactNode;
  className?: string;
}

function Text({ children, className }: TextProps) {
  return <p className={className}>{children}</p>;
}

export default Text;