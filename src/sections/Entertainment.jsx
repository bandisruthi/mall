export default function Entertainment() {
  return (
    <div
      id="entertainment"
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
          Entertainment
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
          A dynamic mix of gaming, events, and immersive experiences
          that drive footfall beyond traditional retail.
        </p>

        {/* SIDE BY SIDE IMAGES */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "40px"
          }}
        >
          <img
            src="/images/mall/eveent.jpeg"
            style={{
              width: "48%",
              height: "320px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />

          <img
            src="/images/mall/game1.jpeg"
            style={{
              width: "48%",
              height: "320px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />
        </div>
      </div>
    </div>
  );
}