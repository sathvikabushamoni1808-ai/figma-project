import type { Business } from "../../data/business_data";
import BusinessItem from "../molecules/BusinessItem";

interface Props {
  businesses: Business[];
}

function BusinessDropdown({ businesses }: Props) {
  return (
    <div
      style={{
        maxHeight: "220px",
        overflowY: "auto",
        border: "1px solid #ddd",
        borderTop: "none",
      }}
    >
      {businesses.map((business) => (
        <BusinessItem
          key={business.id}
          business={business}
        />
      ))}

      <div
        style={{
          padding: "15px",
          fontSize: "14px",
          background: "#fafafa",
        }}
      >
        Can't find your business?{" "}
        <span
          style={{
            color: "#6C4CF1",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Enter your details
        </span>
      </div>
    </div>
  );
}

export default BusinessDropdown;