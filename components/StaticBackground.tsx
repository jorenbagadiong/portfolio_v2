/** Paper backdrop: two soft colour blobs and a faint dot grid. */
const StaticBackground = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 -z-20 bg-bg pointer-events-none"
    style={{
      backgroundImage: [
        "radial-gradient(40rem 30rem at 12% 8%, rgb(var(--accent) / 0.16), transparent 70%)",
        "radial-gradient(36rem 28rem at 92% 30%, rgb(var(--cobalt) / 0.12), transparent 70%)",
        "radial-gradient(30rem 24rem at 60% 100%, rgb(var(--butter) / 0.14), transparent 70%)",
        "radial-gradient(circle, rgb(var(--text) / 0.07) 1px, transparent 1px)",
      ].join(", "),
      backgroundSize: "100% 100%, 100% 100%, 100% 100%, 26px 26px",
    }}
  />
)

export default StaticBackground
