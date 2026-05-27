import { Suspense } from "react";
import AuthenticationGatewayClient from "./client";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <AuthenticationGatewayClient />
    </Suspense>
  );
}