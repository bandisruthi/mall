export default function Hero() {
  return (
    <div style={{
      height: "100vh",
      width: "100%",
      position: "relative",
      overflow: "hidden"
    }}>

      {/* VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }}
      >
        <source src="/videos/mall.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        color: "white"
      }}>
        <div>
          <h1 style={{ fontSize: "60px" }}>
            HYDERABAD’S LARGEST
          </h1>

          <p style={{ marginTop: "10px" }}>
            Sarath City Capital Mall
          </p>
        </div>
      </div>

    </div>
  );
}