export default function Navbar() {
  return (
    <div style={{
      position: "fixed",
      top: 0,
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      padding: "20px 40px",
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(10px)",
      zIndex: 1000,
      color: "white"
    }}>
      {/* Left */}
      <h2 style={{ fontWeight: "bold" }}>
        Sarath City
      </h2>

      {/* Right */}
      <div style={{ display: "flex", gap: "30px" }}>
        <a href="#why" style={{ color: "white", textDecoration: "none" }}>Why</a>
        <a href="#dining" style={{ color: "white", textDecoration: "none" }}>Dining</a>
        <a href="#entertainment" style={{ color: "white", textDecoration: "none" }}>Entertainment</a>
      </div>
    </div>
  );
}