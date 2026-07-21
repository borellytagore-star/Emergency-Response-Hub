import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, emergencyReportsTable } from "@workspace/db";
import {
  SaveHistoryBody,
  DeleteHistoryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /history
router.get("/history", async (req, res): Promise<void> => {
  try {
    const reports = await db
      .select()
      .from(emergencyReportsTable)
      .orderBy(emergencyReportsTable.createdAt);

    const result = reports.map((r) => ({
      ...r,
      firstAid: (r.firstAid as string[]) ?? [],
      avoid: (r.avoid as string[]) ?? [],
    }));

    res.json(result.reverse());
  } catch (err) {
    req.log.error({ err }, "Failed to list history");
    res.status(500).json({ error: "Failed to fetch history." });
  }
});

// POST /history
router.post("/history", async (req, res): Promise<void> => {
  const parsed = SaveHistoryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const [report] = await db
      .insert(emergencyReportsTable)
      .values({
        emergencyType: parsed.data.emergencyType,
        severity: parsed.data.severity,
        confidence: parsed.data.confidence,
        category: parsed.data.category ?? null,
        firstAid: parsed.data.firstAid,
        avoid: parsed.data.avoid ?? [],
        sosMessage: parsed.data.sosMessage,
        latitude: parsed.data.latitude ?? null,
        longitude: parsed.data.longitude ?? null,
        inputType: parsed.data.inputType ?? null,
      })
      .returning();

    res.status(201).json({
      ...report,
      firstAid: (report.firstAid as string[]) ?? [],
      avoid: (report.avoid as string[]) ?? [],
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save history");
    res.status(500).json({ error: "Failed to save emergency report." });
  }
});

// DELETE /history/:id
router.delete("/history/:id", async (req, res): Promise<void> => {
  const params = DeleteHistoryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  try {
    const [deleted] = await db
      .delete(emergencyReportsTable)
      .where(eq(emergencyReportsTable.id, params.data.id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Report not found." });
      return;
    }

    res.sendStatus(204);
  } catch (err) {
    req.log.error({ err }, "Failed to delete history");
    res.status(500).json({ error: "Failed to delete report." });
  }
});

export default router;
