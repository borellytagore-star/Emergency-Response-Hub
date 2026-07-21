import { Router, type IRouter } from "express";
import { GenerateSosBody } from "@workspace/api-zod";

const router: IRouter = Router();

// POST /sos
router.post("/sos", async (req, res): Promise<void> => {
  const parsed = GenerateSosBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { emergencyType, latitude, longitude, additionalInfo } = parsed.data;
  const timestamp = new Date();

  let locationText: string | null = null;
  if (latitude != null && longitude != null) {
    locationText = `GPS: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
  }

  const parts: string[] = [
    `🚨 EMERGENCY SOS — ${emergencyType.toUpperCase()}`,
    `Time: ${timestamp.toISOString()}`,
  ];

  if (locationText) {
    parts.push(`Location: ${locationText}`);
    parts.push(`Maps: https://maps.google.com/?q=${latitude},${longitude}`);
  }

  if (additionalInfo) {
    parts.push(`Details: ${additionalInfo}`);
  }

  parts.push("IMMEDIATE ASSISTANCE REQUIRED. Please call emergency services.");

  const message = parts.join("\n");

  res.json({
    emergencyType,
    message,
    timestamp: timestamp.toISOString(),
    latitude: latitude ?? null,
    longitude: longitude ?? null,
    locationText,
  });
});

export default router;
