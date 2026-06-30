interface StepProps {
  active: boolean;
}

function Step({ active }: StepProps) {
  return (
    <div
      style={{
        width: "10px",
        height: "10px",
        borderRadius: "50%",
        backgroundColor: active ? "#6C4CF1" : "#D9D9D9",
      }}
    ></div>
  );
}

export default Step;