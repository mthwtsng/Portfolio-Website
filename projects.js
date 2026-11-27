window.projectsData = [
  {
    title: "Real-Time Event-Driven Trading System",
    stack: "Rust, Tokio, gRPC, QUIC, UDP, AWS, GCP",
    points: [
      "Bounded-memory Rust/Tokio ingestion pipeline for bursty market feeds, using UDP/FEC reconstruction, kernel socket tuning, and CPU pinning to sustain <strong>sub-40 ms</strong> end-to-end latency.",
      "Cut <strong>100–300 ms</strong> from the execution path with preallocated state leases and offline transaction signing across <strong>13</strong> QUIC, UDP, and HTTP/2 endpoints.",
      "Multi-cloud routing that picks regional endpoints, sheds jobs past a 215 ms window, and tunes fees from queue-depth telemetry: <strong>90%+</strong> execution success under peak load.",
      "Deterministic replay simulator with <strong>695</strong> tests over <strong>5 GB+</strong> of captured events; <strong>0.97</strong> price-path correlation against reference data."
    ],
    githubUrl: "#"
  },
  {
    title: "Full-Stack Forum Platform",
    stack: "Java, Spring Boot, React, Next.js, PostgreSQL",
    points: [
      "Discussion platform with session-based auth (Spring Security/BCrypt), role-based access, relational integrity constraints, and single-pass feed queries."
    ],
    githubUrl: "https://github.com/mthwtsng/sports-forum"
  },
  {
    title: "Gait Analysis Toolkit",
    stack: "Python, NumPy, SciPy, scikit-learn",
    points: [
      "Signal-processing pipeline for bilateral accelerometer data: Butterworth filtering and FFT features for cadence, interval variance, and left/right asymmetry."
    ],
    githubUrl: "#"
  },
  {
    title: "Stock Alert Bot",
    stack: "Python, AWS Lambda, DynamoDB, asyncio",
    points: [
      "Serverless Discord bot with persistent alerts, scheduled checks, and async price retrieval."
    ],
    githubUrl: "https://github.com/mthwtsng/StockAlertBot"
  }
];
