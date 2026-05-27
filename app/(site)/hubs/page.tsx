"use client";

import React, { useState, useEffect, useRef } from "react";

interface MapCoordinates {
  x: number;
  y: number;
  lat: number;
  lng: number;
}

interface HubNode {
  _id: string;
  code: string;
  name: string;
  continent: string;
  country: string;
  mapCordinates: MapCoordinates;
  createdAt: string;
  updatedAt: string;
}



// ─── Leaflet types (avoid full @types/leaflet import for portability) ─────────
declare global {
  interface Window {
    L: any;
  }
}

export default function ActiveHubRegistryPage() {
  const [hubs, setHubs] = useState<HubNode[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 4;

  const mapRef = useRef<any>(null);           // Leaflet map instance
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<string, any>>(new Map());
  const linesRef = useRef<any[]>([]);
  const leafletLoadedRef = useRef(false);

  // ── 1. Load Leaflet CSS + JS dynamically ──────────────────────────────────
  useEffect(() => {
    if (leafletLoadedRef.current) return;
    leafletLoadedRef.current = true;

    // Inject Leaflet CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Inject Leaflet JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => fetchHubs();
    document.head.appendChild(script);
  }, []);

  // ── 2. Fetch hubs from API ────────────────────────────────────────────────
  const fetchHubs = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/hubs");
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data: HubNode[] = await res.json();
      setHubs(data);
      if (data.length > 0) setActiveId(data[0]._id);
    } catch (err: any) {
      setError(err.message || "Failed to load hub nodes.");
    } finally {
      setIsLoading(false);
    }
  };

  // ── 3. Init Leaflet map once hubs are loaded ──────────────────────────────
  useEffect(() => {
    if (!hubs.length || !mapContainerRef.current || mapRef.current) return;
    const L = window.L;
    if (!L) return;

    // Calculate center from hub bounds
    const lats = hubs.map(h => h.mapCordinates.lat);
    const lngs = hubs.map(h => h.mapCordinates.lng);
    const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;

    const map = L.map(mapContainerRef.current, {
      center: [centerLat, centerLng],
      zoom: 4,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
    });
    mapRef.current = map;

    // CARTO Dark Matter tiles
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "© OpenStreetMap contributors © CARTO",
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    // Fit bounds to all hubs with padding
    const bounds = L.latLngBounds(
      hubs.map(h => [h.mapCordinates.lat, h.mapCordinates.lng])
    );
    map.fitBounds(bounds, { padding: [60, 60] });

    // Attribution
    L.control.attribution({ position: "bottomright" })
      .addAttribution("© OpenStreetMap contributors © CARTO")
      .addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [hubs]);

  // ── 4. Render markers + flight lines whenever active/hover state changes ──
  useEffect(() => {
    const L = window.L;
    const map = mapRef.current;
    if (!L || !map || !hubs.length) return;

    // Remove old lines
    linesRef.current.forEach(l => map.removeLayer(l));
    linesRef.current = [];

    // Remove old markers
    markersRef.current.forEach(m => map.removeLayer(m));
    markersRef.current.clear();

    const focusId = hoveredId || activeId;

    // ── Draw arc flight lines between all hub pairs ──────────────────────
    for (let i = 0; i < hubs.length; i++) {
      for (let j = i + 1; j < hubs.length; j++) {
        const a = hubs[i], b = hubs[j];
        const involved = focusId && (a._id === focusId || b._id === focusId);

        // Create curved arc via intermediate points
        const lat1 = a.mapCordinates.lat, lng1 = a.mapCordinates.lng;
        const lat2 = b.mapCordinates.lat, lng2 = b.mapCordinates.lng;

        // Generate arc with 20 interpolated points, bowing upward
        const arcPoints: [number, number][] = [];
        const steps = 20;
        for (let t = 0; t <= steps; t++) {
          const tt = t / steps;
          // Linear interpolation + sinusoidal bow
          const lat = lat1 + (lat2 - lat1) * tt + Math.sin(Math.PI * tt) * (Math.abs(lng2 - lng1) * 0.08);
          const lng = lng1 + (lng2 - lng1) * tt;
          arcPoints.push([lat, lng]);
        }

        const line = L.polyline(arcPoints, {
          color: involved ? "#00F0FF" : "#FF2E93",
          weight: involved ? 1.5 : 0.5,
          opacity: involved ? 0.75 : 0.08,
          smoothFactor: 1,
        }).addTo(map);

        linesRef.current.push(line);
      }
    }

    // ── Draw custom markers for each hub ─────────────────────────────────
    hubs.forEach(hub => {
      const isActive = hub._id === activeId;
      const isHovered = hub._id === hoveredId;
      const isFocused = isActive || isHovered;

      // Build custom HTML marker
      const dotColor = isActive ? "#00F0FF" : "#FF2E93";
      const labelColor = isActive ? "#00F0FF" : isHovered ? "#fbbf24" : "#ffffff";
      const ringHtml = isActive
        ? `<div style="
            position:absolute;
            width:20px;height:20px;
            border-radius:50%;
            border:1px solid #00F0FF;
            top:-6px;left:-6px;
            animation:hubPing 1.8s ease-out infinite;
            pointer-events:none;
          "></div>`
        : "";

      const icon = L.divIcon({
        className: "",
        html: `
          <div style="position:relative;width:8px;height:8px;">
            ${ringHtml}
            <div style="
              width:8px;height:8px;
              border-radius:50%;
              background:${isActive ? "#00F0FF" : "transparent"};
              border:${isActive ? "2px solid #fff" : `2px solid ${dotColor}`};
              box-shadow:${isFocused ? `0 0 8px ${dotColor}88` : "none"};
              cursor:pointer;
            "></div>
            <span style="
              position:absolute;
              left:12px;
              top:-3px;
              font-family:monospace;
              font-size:10px;
              font-weight:900;
              color:${labelColor};
              white-space:nowrap;
              text-shadow:0 1px 4px #000, 0 0 8px #000;
              letter-spacing:0.05em;
              text-transform:uppercase;
              pointer-events:none;
              user-select:none;
            ">${hub.code}</span>
          </div>`,
        iconSize: [8, 8],
        iconAnchor: [4, 4],
      });

      const marker = L.marker(
        [hub.mapCordinates.lat, hub.mapCordinates.lng],
        { icon, zIndexOffset: isActive ? 1000 : isFocused ? 500 : 0 }
      ).addTo(map);

      marker.on("click", () => {
        setActiveId(hub._id);
        // Jump sidebar to the page containing this hub
        const idx = hubs.findIndex(h => h._id === hub._id);
        if (idx !== -1) setPage(Math.floor(idx / PAGE_SIZE));
      });
      marker.on("mouseover", () => setHoveredId(hub._id));
      marker.on("mouseout", () => setHoveredId(null));

      markersRef.current.set(hub._id, marker);
    });
  }, [hubs, activeId, hoveredId]);

  const activeHub = hubs.find(h => h._id === activeId);

  return (
    <>
      {/* Leaflet ping animation */}
      <style>{`
        @keyframes hubPing {
          0%  { transform: scale(1); opacity: 0.9; }
          100%{ transform: scale(2.8); opacity: 0; }
        }
        .leaflet-container { background: #060810 !important; }
        .leaflet-attribution-flag { display: none !important; }
        .leaflet-control-attribution {
          background: rgba(4,6,8,0.7) !important;
          color: #334155 !important;
          font-size: 9px !important;
          border-radius: 0 !important;
          padding: 2px 6px !important;
        }
        .leaflet-control-attribution a { color: #475569 !important; }
        .hub-row-item { transition: background 0.12s, border-left-color 0.12s; }
        .hub-row-item:hover { background: #0B0E12 !important; }
      `}</style>

      <div
        style={{
          background: "#090B0E",
          border: "1px solid #1A2026",
          padding: "24px",
          maxWidth: "1280px",
          margin: "0 auto",
          fontFamily: "monospace",
          color: "#94a3b8",
          userSelect: "none",
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: "20px",
            borderBottom: "1px solid #0f172a",
            paddingBottom: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: "#00F0FF",
                fontWeight: 900,
                display: "block",
                marginBottom: "2px",
              }}
            >
              // LEAFLET_GEO_ENGINE_ACTIVE
            </span>
            <h1
              style={{
                fontSize: "18px",
                fontWeight: 900,
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                margin: 0,
              }}
            >
              Node Operations Interface
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#00F0FF",
                animation: "hubPing 2s ease-out infinite",
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontSize: "9px",
                color: "#475569",
                fontWeight: 700,
                letterSpacing: "0.15em",
              }}
            >
              TILE-ANCHORED / {hubs.length} NODES
            </span>
          </div>
        </div>

        {isLoading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 280px",
              gap: "12px",
            }}
          >
            <div
              style={{
                background: "#040608",
                border: "1px solid #0f172a",
                height: "520px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1e3a5f",
                fontSize: "10px",
                letterSpacing: "0.2em",
              }}
            >
              LOADING TILE ENGINE...
            </div>
            <div
              style={{
                background: "#040608",
                border: "1px solid #0f172a",
                height: "520px",
              }}
            />
          </div>
        ) : error ? (
          <div
            style={{
              border: "1px solid #450a0a",
              background: "#0a0202",
              padding: "16px",
              fontSize: "11px",
              color: "#ef4444",
              fontWeight: 700,
            }}
          >
            // CRITICAL_MAP_EXCEPTION: {error}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 280px",
              gap: "12px",
              alignItems: "stretch",
            }}
          >
            {/* ── Leaflet Map Container ─────────────────────────────── */}
            <div
              style={{
                background: "#040608",
                border: "1px solid #0f172a",
                borderRadius: "2px",
                position: "relative",
                overflow: "hidden",
                minHeight: "520px",
              }}
            >
              <div
                ref={mapContainerRef}
                style={{ position: "absolute", inset: 0 }}
              />

              {/* Zoom controls (custom, top-right) */}
              <div
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  zIndex: 999,
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                }}
              >
                {["+", "−"].map((sym, i) => (
                  <button
                    key={sym}
                    onClick={() =>
                      i === 0
                        ? mapRef.current?.zoomIn()
                        : mapRef.current?.zoomOut()
                    }
                    style={{
                      width: "28px",
                      height: "28px",
                      background: "#090B0E",
                      border: "1px solid #1e293b",
                      color: "#94a3b8",
                      fontFamily: "monospace",
                      fontSize: "16px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      lineHeight: 1,
                      borderRadius: "2px",
                      transition: "border-color 0.15s, color 0.15s",
                    }}
                    onMouseEnter={e => {
                      (e.target as HTMLButtonElement).style.borderColor = "#00F0FF";
                      (e.target as HTMLButtonElement).style.color = "#00F0FF";
                    }}
                    onMouseLeave={e => {
                      (e.target as HTMLButtonElement).style.borderColor = "#1e293b";
                      (e.target as HTMLButtonElement).style.color = "#94a3b8";
                    }}
                  >
                    {sym}
                  </button>
                ))}
              </div>

              {/* Active hub tooltip overlay */}
              {activeHub && (
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    left: "12px",
                    zIndex: 999,
                    background: "rgba(4,6,8,0.92)",
                    border: "1px solid #0f172a",
                    borderLeft: "2px solid #00F0FF",
                    padding: "8px 12px",
                    minWidth: "160px",
                    pointerEvents: "none",
                  }}
                >
                  <span
                    style={{
                      fontSize: "8px",
                      color: "#334155",
                      letterSpacing: "0.15em",
                      fontWeight: 700,
                      display: "block",
                      marginBottom: "3px",
                      textTransform: "uppercase",
                    }}
                  >
                    ACTIVE NODE
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 900,
                      color: "#00F0FF",
                      display: "block",
                      textTransform: "uppercase",
                    }}
                  >
                    {activeHub.code}
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#64748b",
                      display: "block",
                      marginTop: "1px",
                    }}
                  >
                    {activeHub.name}
                  </span>
                  <span
                    style={{
                      fontSize: "9px",
                      color: "#334155",
                      display: "block",
                      marginTop: "4px",
                      fontFamily: "monospace",
                    }}
                  >
                    {activeHub.mapCordinates.lat.toFixed(4)}°{" "}
                    {activeHub.mapCordinates.lng.toFixed(4)}°
                  </span>
                </div>
              )}
            </div>

            {/* ── Sidebar ───────────────────────────────────────────── */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0",
                background: "#040608",
                border: "1px solid #0f172a",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontSize: "8px",
                  color: "#334155",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  padding: "10px 14px 8px",
                  borderBottom: "1px solid #0f172a",
                  textTransform: "uppercase",
                }}
              >
                // SYSTEM_FEED_REGISTRY
              </div>

              {/* Paginated hub rows */}
              <div style={{ flex: 1 }}>
                {hubs.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE).map(hub => {
                  const isActive = hub._id === activeId;
                  const isHovered = hub._id === hoveredId;

                  return (
                    <div
                      key={hub._id}
                      className="hub-row-item"
                      onMouseEnter={() => setHoveredId(hub._id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        setActiveId(hub._id);
                        mapRef.current?.flyTo(
                          [hub.mapCordinates.lat, hub.mapCordinates.lng],
                          6,
                          { animate: true, duration: 0.8 }
                        );
                      }}
                      style={{
                        padding: "12px 14px",
                        borderBottom: "1px solid #050810",
                        cursor: "pointer",
                        borderLeft: `2px solid ${isActive ? "#00F0FF" : "transparent"}`,
                        background: isActive ? "#0A1017" : "transparent",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: "2px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 900,
                            color: isActive ? "#00F0FF" : "#fff",
                            textTransform: "uppercase",
                          }}
                        >
                          {hub.code}
                        </span>
                        <span
                          style={{
                            fontSize: "8px",
                            color: "#334155",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                          }}
                        >
                          {hub.continent}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#475569",
                          textTransform: "uppercase",
                          marginBottom: "1px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {hub.name}
                      </div>
                      <div
                        style={{
                          fontSize: "10px",
                          color: "#334155",
                          fontFamily: "sans-serif",
                        }}
                      >
                        {hub.country}
                      </div>

                      {isActive && (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "8px",
                            marginTop: "10px",
                            paddingTop: "10px",
                            borderTop: "1px solid #0f172a",
                            fontSize: "10px",
                            color: "#475569",
                          }}
                        >
                          <div>
                            <span
                              style={{
                                display: "block",
                                fontSize: "7px",
                                color: "#1e293b",
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                marginBottom: "2px",
                                textTransform: "uppercase",
                              }}
                            >
                              LAT
                            </span>
                            {hub.mapCordinates.lat.toFixed(4)}°
                          </div>
                          <div>
                            <span
                              style={{
                                display: "block",
                                fontSize: "7px",
                                color: "#1e293b",
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                marginBottom: "2px",
                                textTransform: "uppercase",
                              }}
                            >
                              LNG
                            </span>
                            {hub.mapCordinates.lng.toFixed(4)}°
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pagination bar */}
              {hubs.length > PAGE_SIZE && (
                <div
                  style={{
                    borderTop: "1px solid #0f172a",
                    padding: "8px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    background: "#040608",
                  }}
                >
                  {/* Prev */}
                  <button
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                    style={{
                      width: "24px",
                      height: "24px",
                      background: "transparent",
                      border: `1px solid ${page === 0 ? "#0f172a" : "#1e293b"}`,
                      color: page === 0 ? "#1e293b" : "#64748b",
                      fontFamily: "monospace",
                      fontSize: "12px",
                      cursor: page === 0 ? "default" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "2px",
                      transition: "border-color 0.15s, color 0.15s",
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => {
                      if (page > 0) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "#00F0FF";
                        (e.currentTarget as HTMLButtonElement).style.color = "#00F0FF";
                      }
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = page === 0 ? "#0f172a" : "#1e293b";
                      (e.currentTarget as HTMLButtonElement).style.color = page === 0 ? "#1e293b" : "#64748b";
                    }}
                  >
                    ‹
                  </button>

                  {/* Page dots */}
                  <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                    {Array.from({ length: Math.ceil(hubs.length / PAGE_SIZE) }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i)}
                        style={{
                          width: i === page ? "16px" : "5px",
                          height: "5px",
                          borderRadius: "3px",
                          background: i === page ? "#00F0FF" : "#1e293b",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                          transition: "width 0.2s, background 0.2s",
                        }}
                      />
                    ))}
                  </div>

                  {/* Counter */}
                  <span
                    style={{
                      fontSize: "8px",
                      color: "#334155",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, hubs.length)}{" "}
                    <span style={{ color: "#1e293b" }}>/ {hubs.length}</span>
                  </span>

                  {/* Next */}
                  <button
                    onClick={() => setPage(p => Math.min(Math.ceil(hubs.length / PAGE_SIZE) - 1, p + 1))}
                    disabled={page >= Math.ceil(hubs.length / PAGE_SIZE) - 1}
                    style={{
                      width: "24px",
                      height: "24px",
                      background: "transparent",
                      border: `1px solid ${page >= Math.ceil(hubs.length / PAGE_SIZE) - 1 ? "#0f172a" : "#1e293b"}`,
                      color: page >= Math.ceil(hubs.length / PAGE_SIZE) - 1 ? "#1e293b" : "#64748b",
                      fontFamily: "monospace",
                      fontSize: "12px",
                      cursor: page >= Math.ceil(hubs.length / PAGE_SIZE) - 1 ? "default" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "2px",
                      transition: "border-color 0.15s, color 0.15s",
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => {
                      if (page < Math.ceil(hubs.length / PAGE_SIZE) - 1) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "#00F0FF";
                        (e.currentTarget as HTMLButtonElement).style.color = "#00F0FF";
                      }
                    }}
                    onMouseLeave={e => {
                      const atEnd = page >= Math.ceil(hubs.length / PAGE_SIZE) - 1;
                      (e.currentTarget as HTMLButtonElement).style.borderColor = atEnd ? "#0f172a" : "#1e293b";
                      (e.currentTarget as HTMLButtonElement).style.color = atEnd ? "#1e293b" : "#64748b";
                    }}
                  >
                    ›
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            marginTop: "10px",
            background: "#040608",
            border: "1px solid #0f172a",
            padding: "10px 12px",
            fontSize: "10px",
            color: "#334155",
            borderRadius: "2px",
          }}
        >
          <span
            style={{
              fontWeight: 700,
              color: "#1e3a5f",
              fontSize: "8px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "2px",
            }}
          >
            // LEAFLET_ENGINE_ACTIVE
          </span>
          Nodes are pinned to real lat/lng coordinates via Leaflet.js tile engine. CARTO Dark Matter base layer.
          Scroll to zoom · click sidebar rows to fly to node.
        </div>
      </div>
    </>
  );
}