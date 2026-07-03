import BusinessTemplate from "../components/templates/BusinessTemplate";
import Stepper from "../components/molecules/Stepper";
import SearchCard from "../components/organisms/SearchCard";

function BusinessPage() {
  return (
    <BusinessTemplate>
      <h2
        style={{
          color: "#6C4CF1",
          fontStyle: "italic",
        }}
      >
        PocketPay
      </h2>

      <Stepper />

      <SearchCard />
    </BusinessTemplate>
  );
}

export default BusinessPage;