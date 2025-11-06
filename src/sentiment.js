// src/sentiment.js
// Ultra-light test version — only one tweet per session from @blknoiz06

export async function fetchSentiment() {
  const bearer = process.env.REACT_APP_TWITTER_BEARER;
  const username = "blknoiz06"; // Ansem's actual handle

  if (!bearer) {
    console.error("❌ Missing Twitter bearer token (.env not set)");
    return 50; // neutral fallback
  }

  // 🧠 Cache system: use the stored score if available
  const cached = sessionStorage.getItem("bullsentiment");
  if (cached) {
    console.log("✅ Using cached sentiment:", cached);
    return Number(cached);
  }

  try {
    const endpoint = `https://api.twitter.com/2/tweets/search/recent?query=from:${encodeURIComponent(
      username
    )}&max_results=1&tweet.fields=text`;
    const res = await fetch(`https://corsproxy.io/?${endpoint}`, {
      headers: { Authorization: `Bearer ${bearer}` },
    });

    const data = await res.json();

    if (!data.data || !data.data.length) {
      console.warn("⚠️ No tweets found — fallback to neutral.");
      return 50;
    }

    const tweet = data.data[0].text.toLowerCase();
    console.log("🐂 Latest tweet:", tweet);

    const positives = ["bullish", "pump", "moon", "buy", "up", "gain"];
    const negatives = ["bearish", "dump", "crash", "sell", "down", "loss"];

    let score = 50;

    for (const word of positives) if (tweet.includes(word)) score += 15;
    for (const word of negatives) if (tweet.includes(word)) score -= 15;

    score = Math.max(0, Math.min(100, score));

    // 💾 Cache it for the current browser session
    sessionStorage.setItem("bullsentiment", score);
    console.log(`🐂 ${username}'s sentiment score: ${score}`);

    return score;
  } catch (err) {
    console.error("⚠️ Error fetching tweet:", err);
    return 50; // neutral fallback on error
  }
}
