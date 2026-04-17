export default function Dining() {
  return (
    <div
      id="dining"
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
          Dining & Lifestyle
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
          A vibrant dining ecosystem that transforms the mall into a lifestyle
          destination, increasing dwell time and repeat visits.
        </p>

        {/* 3 IMAGE GRID */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "40px",
            flexWrap: "wrap"
          }}
        >
          <img
            src="/images/food/food1.jpeg"
            style={{
              width: "320px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />

          <img
            src="/images/food/food2.jpeg"
            style={{
              width: "320px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />

          <img
            src="/images/food/food3.jpeg"
            style={{
              width: "320px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />
        </div>
      </div>
    </div>
  );
}