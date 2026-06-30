import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function BusinessTemplate({ children }: Props) {
  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "40px",
      }}
    >
      {children}
    </div>
  );
}

export default BusinessTemplate;