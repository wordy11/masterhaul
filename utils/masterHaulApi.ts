/**
 * Master Haul Hardened Data Transport Core
 * Automatically streams low-level network packet errors to the Notification HUD
 */
export async function masterHaulRequest(
  endpoint: string,
  options: RequestInit = {},
  showNotification: (type: "SUCCESS" | "ERROR" | "INFO", title: string, message: string) => void
) {
  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  try {
    const response = await fetch(endpoint, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    // Handle structural network anomalies
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.message || `HTTP payload transport error code: ${response.status}`;
      
      showNotification(
        "ERROR", 
        `GATEWAY_FAULT_${response.status}`, 
        errorMessage
      );
      return { error: true, status: response.status, data: null };
    }

    const data = await response.json();
    return { error: false, status: response.status, data };

  } catch (netErr) {
    // Catch hard disconnects, DNS drops, or timed-out connections
    showNotification(
      "ERROR",
      "NETWORK_COLLISION",
      "Packet transport matrix failed to locate target Master Haul routing gateway."
    );
    return { error: true, status: 500, data: null };
  }
}