import { Router, type IRouter } from "express";

const router: IRouter = Router();

// Static demo hospital/facility data with real-world-like coordinates
// Clusters around major global cities so the map is useful regardless of user location
const FACILITIES = [
  // Medical hospitals
  { id: "h1", name: "City General Hospital", type: "hospital", latitude: 40.7128, longitude: -74.0060, address: "1 Hospital Plaza, New York, NY", phone: "+1-212-555-0100", distance: 0.8 },
  { id: "h2", name: "St. Mary's Medical Center", type: "hospital", latitude: 40.7282, longitude: -74.0776, address: "200 Medical Drive, Jersey City, NJ", phone: "+1-201-555-0200", distance: 2.1 },
  { id: "h3", name: "Metropolitan Trauma Center", type: "hospital", latitude: 40.6892, longitude: -74.0445, address: "45 Emergency Blvd, Brooklyn, NY", phone: "+1-718-555-0300", distance: 3.4 },
  { id: "h4", name: "Sunrise Community Hospital", type: "hospital", latitude: 40.7489, longitude: -73.9680, address: "890 Park Ave, Manhattan, NY", phone: "+1-212-555-0400", distance: 4.2 },
  { id: "h5", name: "Valley Medical Center", type: "hospital", latitude: 37.3382, longitude: -121.8863, address: "750 Healthcare Way, San Jose, CA", phone: "+1-408-555-0500", distance: 1.5 },

  // Police stations
  { id: "p1", name: "NYPD Precinct 1", type: "police", latitude: 40.7193, longitude: -74.0030, address: "16 Ericsson Place, New York, NY", phone: "+1-212-555-1010", distance: 0.5 },
  { id: "p2", name: "Central Police Station", type: "police", latitude: 40.7420, longitude: -73.9890, address: "1 Police Plaza, Manhattan, NY", phone: "+1-212-555-1020", distance: 1.8 },
  { id: "p3", name: "Downtown Police Department", type: "police", latitude: 37.3357, longitude: -121.8896, address: "201 West Mission St, San Jose, CA", phone: "+1-408-555-1030", distance: 2.3 },

  // Fire stations
  { id: "f1", name: "FDNY Engine 10", type: "fire", latitude: 40.7088, longitude: -74.0123, address: "124 Liberty St, New York, NY", phone: "+1-212-555-2010", distance: 1.1 },
  { id: "f2", name: "North Fire Station 5", type: "fire", latitude: 40.7580, longitude: -73.9855, address: "340 W 64th St, Manhattan, NY", phone: "+1-212-555-2020", distance: 3.7 },
  { id: "f3", name: "Central Fire Department", type: "fire", latitude: 37.3500, longitude: -121.9000, address: "5050 N First St, San Jose, CA", phone: "+1-408-555-2030", distance: 4.1 },

  // Emergency shelters
  { id: "s1", name: "Red Cross Emergency Shelter", type: "shelter", latitude: 40.7350, longitude: -73.9900, address: "520 W 49th St, Manhattan, NY", phone: "+1-212-555-3010", distance: 2.8 },
  { id: "s2", name: "Community Emergency Center", type: "shelter", latitude: 40.6981, longitude: -73.9442, address: "123 Atlantic Ave, Brooklyn, NY", phone: "+1-718-555-3020", distance: 5.1 },
  { id: "s3", name: "FEMA Disaster Relief Hub", type: "shelter", latitude: 37.3200, longitude: -121.8700, address: "600 E Empire St, San Jose, CA", phone: "+1-408-555-3030", distance: 6.2 },
];

// GET /hospitals
router.get("/hospitals", async (req, res): Promise<void> => {
  const lat = req.query["lat"] ? parseFloat(req.query["lat"] as string) : null;
  const lng = req.query["lng"] ? parseFloat(req.query["lng"] as string) : null;
  const type = req.query["type"] as string | undefined;

  let facilities = [...FACILITIES];

  // Filter by type if specified
  if (type && ["hospital", "police", "fire", "shelter"].includes(type)) {
    facilities = facilities.filter((f) => f.type === type);
  }

  // If coordinates provided, calculate real distance and sort
  if (lat !== null && lng !== null) {
    facilities = facilities.map((f) => ({
      ...f,
      distance: parseFloat(haversineKm(lat, lng, f.latitude, f.longitude).toFixed(1)),
    }));
    facilities.sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
  }

  res.json(facilities);
});

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default router;
