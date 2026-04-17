export default function Why() {
  return (
    <div
      id="why"
      style={{
        padding: "140px 20px",
        display: "flex",
        justifyContent: "center",
        scrollMarginTop: "80px",
        background: "black",
        color: "white"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          width: "100%",
          textAlign: "center"
        }}
      >
        {/* Heading */}
        <h2 style={{ fontSize: "48px" }}>
          Why Sarath City
        </h2>

        {/* Text */}
        <p
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            opacity: 0.7,
            lineHeight: "1.6"
          }}
        >
          Strategically located in Hyderabad’s prime tech corridor,
          Sarath City Capital Mall attracts a high-value urban audience,
          delivering unmatched visibility and engagement for brands.
        </p>

        {/* IMAGE */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "40px"
        }}>
          <img
            src="/images/mall/mall1.jpeg"
            style={{
              width: "100%",
              maxWidth: "900px",
              height: "400px",
              objectFit: "cover",
              borderRadius: "25px"
            }}
          />
        </div>
      </div>
    </div>
  );
}