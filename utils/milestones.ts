export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: "COMPLETED" | "CURRENT" | "UPCOMING";
  timestamp: string | null;
}

/**
 * Computes deterministic tracking milestones based on spatial constraints and time deltas
 */
export function computeMilestones(
  status: string, 
  createdAt: Date, 
  updatedAt: Date, 
  distanceKm: number
): Milestone[] {
  const createdTime = new Date(createdAt).getTime();
  const updatedTime = new Date(updatedAt).getTime();
  
  // Calculate a dynamic transit duration baseline proportional to travel distance
  // e.g., 500km = ~3.5 hours (~210 mins) transit buffer window
  const transitSpeedKmh = 140; 
  const computedTransitDurationMs = (distanceKm / transitSpeedKmh) * 60 * 60 * 1000;
  
  // Base configuration list map
  const timelineConfig = [
    {
      id: "01",
      triggerStatus: "PENDING",
      title: "MANIFEST SECURED",
      description: "Digital verification signature attached to genesis payload block.",
      getTime: () => createdTime
    },
    {
      id: "02",
      triggerStatus: "PENDING",
      title: "ARMORED TRANSFER TO NODE",
      description: "Physical package moved into secure holding at originating perimeter base.",
      // Occurs realistically 15 mins after genesis creation block
      getTime: () => createdTime + (15 * 60 * 1000)
    },
    {
      id: "03",
      triggerStatus: "IN_TRANSIT",
      title: "IN_TRANSIT // AIR ESCORT",
      description: "Cross-border flight plan active. Scanning transit airspace for anomalies.",
      // Begins immediately upon updated timestamp switch to IN_TRANSIT
      getTime: () => status === "IN_TRANSIT" || status === "DELIVERED" ? updatedTime : null
    },
    {
      id: "04",
      triggerStatus: "DELIVERED",
      title: "DESTINATION ARRIVAL",
      description: "Cargo safely offloaded into terminal lockbox array. Awaiting target clearance.",
      // Arrives toward the end of transit window or maps directly to delivered window minus 10m
      getTime: () => status === "DELIVERED" ? updatedTime - (10 * 60 * 1000) : null
    },
    {
      id: "05",
      triggerStatus: "DELIVERED",
      title: "FINAL DISCHARGE COMPLETED",
      description: "Handover authorized via biometric confirmation token.",
      getTime: () => status === "DELIVERED" ? updatedTime : null
    }
  ];

  // Determine active pointer index matching current status
  let currentActiveIndex = 0;
  if (status === "IN_TRANSIT") currentActiveIndex = 2;
  if (status === "DELIVERED") currentActiveIndex = 4;
  if (status === "CANCELLED") currentActiveIndex = -1; // Handled exception block

  return timelineConfig.map((step, idx) => {
    let stepStatus: "COMPLETED" | "CURRENT" | "UPCOMING" = "UPCOMING";
    let estimatedTime: number | null = step.getTime();

    if (currentActiveIndex === -1) {
      stepStatus = "UPCOMING"; // If cancelled, keep unfulfilled milestones grayed out
    } else if (idx < currentActiveIndex) {
      stepStatus = "COMPLETED";
    } else if (idx === currentActiveIndex) {
      stepStatus = "CURRENT";
      // If it's current state, fall back to current processing epoch if timestamp isn't calculated yet
      if (!estimatedTime) estimatedTime = Date.now();
    }

    // Enforce safety cap so milestone history stamps never clip into the future relative to current time
    if (estimatedTime && estimatedTime > Date.now()) {
      estimatedTime = Date.now() - (5 * 60 * 1000); 
    }

    return {
      id: step.id,
      title: step.title,
      description: step.description,
      status: stepStatus,
      timestamp: estimatedTime && (stepStatus === "COMPLETED" || stepStatus === "CURRENT") 
        ? new Date(estimatedTime).toISOString() 
        : null
    };
  });
}