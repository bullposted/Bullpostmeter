import "./styles.css";
import { useState, useEffect } from "react";
import GaugeChart from "react-gauge-chart";
import { fetchSentiment } from "./sentiment"; // ✅ import your new sentiment fetcher

export default function App() {
  const [score, setScore] = useState(60);
  const [trend, setTrend] = useState("neutral");
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const update = async () => {
      const newScore = await fetchSentiment(); // pulls 1 tweet (blknoiz06)
      setScore(newScore);
      setTrend(newScore > 60 ? "greed" : newScore < 40 ? "fear" : "neutral");
      setLastUpdated(new Date().toLocaleTimeString());
    };

    update(); // run once on load
  }, []);

  const getColor = () => {
    if (trend === "greed") return "#00ff88";
    if (trend === "fear") return "#ff0044";
    return "#ffaa00";
  };

  return (
    <div
      style={{
        backgroundColor: "#0a0a0a",
        color: "white",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "monospace",
      }}
    >
      <h1
        style={{ fontSize: "2.5rem", color: "#ffaa00", marginBottom: "20px" }}
      >
        🐂 Bull Meter
      </h1>

      {/* Smooth animated gauge */}
      <GaugeChart
        id="bullmeter-gauge"
        nrOfLevels={20}
        colors={["#ff0044", "#ffaa00", "#00ff88"]}
        arcWidth={0.3}
        percent={score / 100}
        textColor="#ffffff"
        needleColor="#ffffff"
        animate={true}
        animDelay={0}
        animationDuration={2000}
      />

      <h2 style={{ fontSize: "2rem", color: getColor(), marginTop: "10px" }}>
        {Math.round(score)}
      </h2>

      <p style={{ fontSize: "1.2rem", color: getColor(), marginTop: "10px" }}>
        {trend === "greed" && "Market Sentiment: Greed 🤑"}
        {trend === "fear" && "Market Sentiment: Fear 😨"}
        {trend === "neutral" && "Market Sentiment: Neutral 😐"}
      </p>

      {lastUpdated && (
        <p style={{ marginTop: "10px", fontSize: "0.9rem", color: "#888" }}>
          Last updated: {lastUpdated}
        </p>
      )}

      <p style={{ marginTop: "40px", fontSize: "0.9rem", color: "#666" }}>
        Powered by <strong>Bullposted.com</strong>
      </p>
    </div>
  );
}
