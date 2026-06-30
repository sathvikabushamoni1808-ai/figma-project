import type { Business } from "../../data/business_data";

interface BusinessItemProps {
  business: Business;
}

function BusinessItem({ business }: BusinessItemProps) {
  return (
    <div
      style={{
        padding: "14px",
        cursor: "pointer",
        borderBottom: "1px solid #eee",
      }}
    >
      {business.name}
    </div>
  );
}

export default BusinessItem;