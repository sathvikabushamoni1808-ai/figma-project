import { useMemo, useState } from "react";
import SearchBar from "../molecules/SearchBar";
import BusinessDropdown from "./BusinessDropdown";
import { businesses } from "../../data/business_data";

function SearchCard() {
  const [search, setSearch] = useState("");

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) =>
      business.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div
      style={{
        width: "550px",
        margin: "60px auto",
      }}
    >
      <h2>Search for your business</h2>

      <p
        style={{
          color: "#777",
          marginBottom: "20px",
        }}
      >
        Sole trader, freelancer or not registered with Companies House?
      </p>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <BusinessDropdown
        businesses={filteredBusinesses}
      />
    </div>
  );
}

export default SearchCard;