export default function Retail() {
  return (
    <div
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
          Retail Experience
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
          A dynamic mix of global and national brands creates a vibrant
          shopping ecosystem, attracting high footfall and strong consumer engagement.
        </p>

        {/* IMAGES SIDE BY SIDE */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "40px"
          }}
        >
          <img
            src="/images/mall/mall3.jpeg"
            style={{
              width: "48%",
              height: "320px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />

          <img
            src="/images/mall/mall2.jpeg"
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