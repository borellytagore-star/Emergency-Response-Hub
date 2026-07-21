import { useEffect, useState } from "react";
import { useGetNearbyHospitals, getGetNearbyHospitalsQueryKey } from "@workspace/api-client-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapPin, Phone, Navigation, Crosshair } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Fix for leaflet default markers in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons based on facility type
const getIcon = (type: string) => {
  let color = "blue";
  if (type === "hospital") color = "red";
  if (type === "police") color = "blue";
  if (type === "fire") color = "orange";
  if (type === "shelter") color = "green";

  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  return null;
}

export default function Nearby() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>("hospital");

  const { data: facilities, isLoading } = useGetNearbyHospitals(
    { lat: position?.[0], lng: position?.[1], type: selectedType },
    { query: { enabled: !!position, queryKey: getGetNearbyHospitalsQueryKey({ lat: position?.[0], lng: position?.[1], type: selectedType }) } }
  );

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          setGeoError("Could not get your location. Displaying default area.");
          setPosition([37.7749, -122.4194]); // Default to SF
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    } else {
      setGeoError("Geolocation is not supported by your browser.");
      setPosition([37.7749, -122.4194]);
    }
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-80px)] animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Nearby Facilities</h1>
          {geoError && <p className="text-sm text-destructive">{geoError}</p>}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {["hospital", "police", "fire", "shelter"].map((type) => (
            <Button 
              key={type} 
              variant={selectedType === type ? "default" : "outline"}
              className="capitalize whitespace-nowrap"
              onClick={() => setSelectedType(type)}
            >
              {type}s
            </Button>
          ))}
        </div>
      </div>

      <Card className="flex-1 overflow-hidden relative border-2 border-border shadow-sm rounded-xl">
        {!position ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/50 z-10">
            <Crosshair className="h-10 w-10 text-muted-foreground animate-pulse mb-4" />
            <p className="font-medium">Locating you...</p>
          </div>
        ) : (
          <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%", zIndex: 1 }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ChangeView center={position} />
            
            {/* User Marker */}
            <Marker position={position} icon={getIcon("user")}>
              <Popup>
                <div className="font-bold">You are here</div>
              </Popup>
            </Marker>

            {/* Facility Markers */}
            {facilities?.map((facility) => (
              <Marker 
                key={facility.id} 
                position={[facility.latitude, facility.longitude]}
                icon={getIcon(facility.type)}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <h3 className="font-bold text-lg leading-tight mb-1">{facility.name}</h3>
                    <p className="text-sm capitalize text-muted-foreground mb-2">{facility.type}</p>
                    {facility.address && <p className="text-sm mb-2 flex items-start"><MapPin className="h-4 w-4 mr-1 mt-0.5 shrink-0" />{facility.address}</p>}
                    {facility.distance && <p className="text-sm font-medium mb-3">~{(facility.distance).toFixed(1)} miles away</p>}
                    
                    <div className="flex gap-2 mt-2">
                      {facility.phone && (
                        <a href={`tel:${facility.phone}`} className="flex-1 flex items-center justify-center py-2 px-3 bg-green-100 text-green-800 rounded-md text-sm font-bold hover:bg-green-200 transition-colors">
                          <Phone className="h-4 w-4 mr-1" /> Call
                        </a>
                      )}
                      <a 
                        href={`https://www.google.com/maps/dir/?api=1&destination=${facility.latitude},${facility.longitude}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center py-2 px-3 bg-primary text-primary-foreground rounded-md text-sm font-bold hover:bg-primary/90 transition-colors"
                      >
                        <Navigation className="h-4 w-4 mr-1" /> Navigate
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </Card>
    </div>
  );
}
