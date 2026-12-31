export function GuideHeading({ image, children }) {
  return (
    <h2 style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: "5.5rem 0 0.75rem", background: "#EAE3D8", borderRadius: "10px", padding: "0.25rem 0.75rem" }}>
      <img src={image} alt="" width={800} height={800} loading="lazy" decoding="async"
        style={{ display: "block", width: "clamp(56px, 12vw, 84px)", height: "auto", aspectRatio: "1 / 1", objectFit: "contain", flexShrink: 0 }}
      />
      <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{children}</span>
    </h2>
  );
}

export default function GuideBody({ title, children }) {
  return (
    <div style={{ maxWidth: 768, margin: "0 auto", padding: "40px 16px" }}>
      <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2rem)", fontWeight: 600, marginBottom: "2.5rem" }}>
        {title}
        <span aria-hidden="true" style={{ display: "block", width: "100%", height: "2px", background: "linear-gradient(to right, #817568, transparent)", marginTop: "0.75rem" }} />
      </h1>

      {children}
    </div>
  );
}
