import Step from "../atoms/Step";
import Divider from "../atoms/Divider";

function Stepper() {
  return (
    <div style={{ width: "700px", margin: "40px auto" }}>
      {/* Top Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Step active={true} />
        <Divider />
        <Step active={false} />
        <Divider />
        <Step active={false} />
      </div>

      {/* Labels */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "10px",
          fontSize: "14px",
        }}
      >
        <span>Your business</span>
        <span>Business activity</span>
        <span>Your details</span>
      </div>
    </div>
  );
}

export default Stepper;