import { Router, type IRouter } from "express";
import {
  AnalyzeTextBody,
  AnalyzeImageBody,
  AnalyzeVoiceBody,
} from "@workspace/api-zod";
import { analyzeEmergencyText, analyzeEmergencyImage } from "../../lib/gemini";

const router: IRouter = Router();

// POST /emergency/analyze-text
router.post("/emergency/analyze-text", async (req, res): Promise<void> => {
  const parsed = AnalyzeTextBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const result = await analyzeEmergencyText(parsed.data.description);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Text analysis failed");
    res.status(500).json({ error: "Failed to analyze emergency. Please try again." });
  }
});

// POST /emergency/analyze-image
router.post("/emergency/analyze-image", async (req, res): Promise<void> => {
  const parsed = AnalyzeImageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const result = await analyzeEmergencyImage(
      parsed.data.imageData,
      parsed.data.mimeType,
    );
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Image analysis failed");
    res.status(500).json({ error: "Failed to analyze image. Please try again." });
  }
});

// POST /emergency/analyze-voice
router.post("/emergency/analyze-voice", async (req, res): Promise<void> => {
  const parsed = AnalyzeVoiceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    // Voice transcript is analyzed the same way as text
    const result = await analyzeEmergencyText(parsed.data.transcript);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Voice analysis failed");
    res.status(500).json({ error: "Failed to analyze voice transcript. Please try again." });
  }
});

// GET /emergency/stats
router.get("/emergency/stats", async (req, res): Promise<void> => {
  try {
    const { db, emergencyReportsTable } = await import("@workspace/db");
    const { sql } = await import("drizzle-orm");

    const reports = await db.select().from(emergencyReportsTable);

    const bySeverity: Record<string, number> = {};
    const byType: Record<string, number> = {};
    let totalConfidence = 0;

    for (const r of reports) {
      bySeverity[r.severity] = (bySeverity[r.severity] ?? 0) + 1;
      byType[r.emergencyType] = (byType[r.emergencyType] ?? 0) + 1;
      totalConfidence += r.confidence;
    }

    const recentActivity = reports
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((r) => ({
        ...r,
        firstAid: (r.firstAid as string[]) ?? [],
        avoid: (r.avoid as string[]) ?? [],
      }));

    res.json({
      totalEmergencies: reports.length,
      bySeverity,
      byType,
      avgConfidence: reports.length > 0 ? Math.round(totalConfidence / reports.length) : 0,
      recentActivity,
    });
  } catch (err) {
    req.log.error({ err }, "Stats fetch failed");
    res.status(500).json({ error: "Failed to fetch stats." });
  }
});

export default router;
