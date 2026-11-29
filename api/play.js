const ytSearch = require("yt-search");

function extractId(rawUrl = "") {
  const m =
    String(rawUrl).match(/[?&]v=([\w-]{11})/) ||
    String(rawUrl).match(/youtu\.be\/([\w-]{11})/) ||
    String(rawUrl).match(/\/shorts\/([\w-]{11})/) ||
    String(rawUrl).match(/\/embed\/([\w-]{11})/);
  return m ? m[1] : null;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const rawUrl = (req.query && req.query.url) || "";
  const videoId = extractId(rawUrl);

  if (!videoId) {
    return res.status(400).json({
      success: false,
      error: "Geçersiz YouTube linki veya video ID"
    });
  }

  try {
    const info = await ytSearch({ videoId });
    const title = (info && info.title) ? String(info.title) : `YouTube ${videoId}`;

    return res.status(200).json({
      success: true,
      id: videoId,
      title,
      url: ""
    });
  } catch (err) {
    return res.status(502).json({
      success: false,
      error: (err && err.message) ? String(err.message) : "Video bilgisi alınamadı"
    });
  }
};
