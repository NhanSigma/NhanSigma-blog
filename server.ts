import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get("/api/dreamhack", async (req, res) => {
    const handle = (req.query.handle as string) || "NhanSigma";
    try {
      // Fetching from Dreamhack.io wargame ranking API
      const response = await fetch(
        `https://dreamhack.io/api/v1/leaderboard/wargame/?search=${encodeURIComponent(handle)}`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            "Accept": "application/json",
            "Referer": "https://dreamhack.io/leaderboard/wargame",
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Dreamhack response status error: ${response.status}`);
      }

      const data = (await response.json()) as any;
      console.log(`Dreamhack response for ${handle}:`, JSON.stringify(data).substring(0, 500));

      let matchedResult = null;
      if (data && Array.isArray(data.results)) {
        matchedResult = data.results.find((item: any) => {
          const nickname = item.user?.nickname || item.nickname || "";
          return nickname.toLowerCase() === handle.toLowerCase();
        });
      }

      if (matchedResult) {
        res.json({
          success: true,
          score: Number(matchedResult.score) || 2218,
          rank: Number(matchedResult.rank) || 1102,
          level: Number(matchedResult.user?.level || matchedResult.level) || 6,
          source: "dreamhack_api"
        });
      } else {
        console.warn(`User ${handle} not found in Dreamhack search. Using current profile defaults.`);
        res.json({
          success: true,
          score: 2218,
          rank: 1102,
          level: 6,
          source: "dreamhack_fallback"
        });
      }
    } catch (error: any) {
      console.error("Error fetching Dreamhack stats:", error.message);
      res.json({
        success: false,
        score: 2218,
        rank: 1102,
        level: 6,
        source: "dreamhack_fallback_error",
        error: error.message
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
