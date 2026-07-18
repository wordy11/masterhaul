// @/app/tracking/page.tsx
import React from "react";
import { redirect } from "next/navigation";
import { TrackingClientContainer } from "./TrackingClientContainer";

interface TrackingMilestone {
  id: string;
  title: string;
  description: string;
  status: string;
  timestamp: string | null;
}

interface TrackingState {
  id: string;
  trackingId: string;
  senderEmail: string;
  receiverEmail: string;
  fromHubCode: string;
  destinationHubCode: string;
  weightKg: number;
  distanceKm: number;
  cost: number; 
  status: string;
  isPaid: boolean;
  paymentVerified: boolean;
  createdAt: string;
  updatedAt: string;
  description: string[];
  imageUrls: string[];
  nodes: {
    origin: { code: string; name: string; lat: number; lng: number };
    destination: { code: string; name: string; lat: number; lng: number };
  };
  serviceTier: {
    title: string;
    tag: string;
    ratePerKg: number;
    ratePerKm: number;
  };
  milestones: TrackingMilestone[];
}

/**
 * Communicates with the core service layer to resolve tracking metadata
 */
async function getTrackingProfile(trackingCode: string): Promise<TrackingState | null> {
  if (!trackingCode || trackingCode.trim() === "") return null;

  try {
    const host = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const response = await fetch(`${host}/api/track/${encodeURIComponent(trackingCode.toUpperCase())}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 0 } 
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`INTERNAL_ORDER_FETCH_FAULT: Status ${response.status}`);
    }

    const orderData = await response.json();

    let paid = false;
    if (orderData.payment != null) {
      paid = true;
    }

    // Verify payment state configuration details explicitly
    let verifiedPayment = false;
    if ((orderData.payment != null) && (orderData.payment.verified === true)) {
      verifiedPayment = true;
    }

    // Parse specific array string values out from modern orderItems entity arrays
    const parsedManifestDescriptions: string[] = Array.isArray(orderData.orderItems)
      ? orderData.orderItems.map((item: any) => item?.desc || "").filter(Boolean)
      : [];

    return {
      id: orderData._id || orderData.id,
      trackingId: orderData.trackingId,
      senderEmail: orderData.senderEmail,
      receiverEmail: orderData.receiverEmail,
      fromHubCode: orderData.fromHubCode,
      destinationHubCode: orderData.destinationHubCode,
      weightKg: orderData.weightKg,
      distanceKm: orderData.distanceKm,
      cost: Number(orderData.cost), 
      status: orderData.status,
      isPaid: paid,
      paymentVerified: verifiedPayment,
      createdAt: orderData.createdAt,
      updatedAt: orderData.updatedAt,
      description: parsedManifestDescriptions,
      imageUrls: orderData.imageUrls || [],
      nodes: {
        origin: {
          code: orderData.fromHub?.code || orderData.fromHubCode,
          name: orderData.fromHub?.name || "Origin Hub",
          lat: orderData.fromHub?.mapCordinates?.lat || 6.5244,
          lng: orderData.fromHub?.mapCordinates?.lng || 3.3792,
        },
        destination: {
          code: orderData.destinationHub?.code || orderData.destinationHubCode,
          name: orderData.destinationHub?.name || "Terminal Destination",
          lat: orderData.destinationHub?.mapCordinates?.lat || 30.0444, // Matched template geometry coordinate constants
          lng: orderData.destinationHub?.mapCordinates?.lng || 31.2357,
        }
      },
      serviceTier: {
        title: orderData.serviceTier?.title || "Standard Deployment Vector",
        tag: orderData.serviceTier?.tag || "standard",
        ratePerKg: orderData.serviceTier?.ratePerKg || 0,
        ratePerKm: orderData.serviceTier?.ratePerKm || 0,
      },
      milestones: orderData.milestones || [],
    };
  } catch (error) {
    console.error("DATA_ROUTING_INGESTION_ERROR // FETCH FAILED:", error);
    return null;
  }
}

export default async function TrackingPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const resolvedParams = await searchParams;
  const trackingData = await getTrackingProfile(resolvedParams.id || "");

  async function handleSearchAction(formData: FormData) {
    "use server";
    const targetId = formData.get("trackingId")?.toString().trim();
    if (targetId) {
      redirect(`/tracking?id=${encodeURIComponent(targetId)}`);
    }
  }

  return (
    <div className="min-h-screen bg-[#07090C] py-12 px-4 flex flex-col items-center justify-center selection:bg-[#00F0FF]/30">
      <div className="w-full max-w-xl bg-[#0D0F12] border-2 border-[#1F262E] p-6 font-mono mb-6 text-slate-200 shadow-2xl rounded-sm">
        <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block mb-2">
          // RADAR CORE INGESTION GATEWAY
        </span>
        <form action={handleSearchAction} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            name="trackingId"
            defaultValue={resolvedParams.id || ""}
            placeholder="ENTER MOVEMENT ID (e.g. TRK-20260523-5716)"
            className="flex-1 bg-black border border-slate-800 text-sm p-3 text-white focus:outline-none focus:border-[#00F0FF] placeholder-slate-600 tracking-wider uppercase rounded-sm"
            required
          />
          <button
            type="submit"
            className="bg-[#00F0FF] hover:bg-[#00D2E0] transition-colors text-black font-bold uppercase text-xs px-6 py-3 tracking-widest rounded-sm"
          >
            LOCATE_TARGET
          </button>
        </form>
      </div>

      {trackingData ? (
        <TrackingClientContainer seed={trackingData} />
      ) : (
        <div className="w-full max-w-xl text-center py-12 border border-dashed border-slate-900 font-mono text-xs text-slate-600 tracking-wider bg-[#0D0F12]/30 rounded-sm">
          {resolvedParams.id 
            ? "TARGET NOT RECORDED // UNKNOWN TRACKING IDENTIFIER" 
            : "AWAITING INGESTION PARAMETERS // NO ACTIVE TARGET ASSIGNED"}
        </div>
      )}
    </div>
  );
}