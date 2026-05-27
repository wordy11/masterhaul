import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ServiceService } from "@/lib/services/services.service";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const sessionCookie =
      request.cookies.get("mh_session_token")?.value;

    const { db } = await connectToDatabase();
    const serviceService = new ServiceService(db);

    const service = await serviceService.getService(id);

    if (!service) {
      return NextResponse.json(
        { error: "Service definition not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(service, { status: 200 });
  } catch (error: any) {
    if (
      error.message === "ERR_AUTH_INVALID_SESSION" ||
      error.message === "ERR_AUTH_IDENTITY_ABSENT"
    ) {
      return NextResponse.json(
        { error: "Access denied: Missing valid credentials." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Internal server error occurred while fetching service.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    const sessionCookie =
      request.cookies.get("mh_session_token")?.value;

    const body = await request.json();

    const { title, ratePerKg, ratePerKm } = body;

    const { db } = await connectToDatabase();

    const serviceService = new ServiceService(db);

    const updatePayload: any = {};

    if (title !== undefined)
      updatePayload.title = title;

    if (ratePerKg !== undefined)
      updatePayload.ratePerKg = Number(ratePerKg);

    if (ratePerKm !== undefined)
      updatePayload.ratePerKm = Number(ratePerKm);

    const updatedService =
      await serviceService.modifyService(
        sessionCookie,
        id,
        updatePayload
      );

    return NextResponse.json(
      {
        success: true,
        message:
          "Service definition successfully committed.",
        data: updatedService,
      },
      { status: 200 }
    );
  } catch (error: any) {
    if (
      error.message === "ERR_AUTH_INVALID_SESSION" ||
      error.message === "ERR_AUTH_IDENTITY_ABSENT"
    ) {
      return NextResponse.json(
        { error: "Access denied: Missing valid credentials." },
        { status: 401 }
      );
    }

    if (error.message === "ERR_VAL_NEGATIVE_RATES") {
      return NextResponse.json(
        {
          error:
            "Validation layout constraints violated.",
        },
        { status: 400 }
      );
    }

    if (error.message === "ERR_SYS_MUTATION_MISSED") {
      return NextResponse.json(
        {
          error:
            "Target service document identity absent.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        error:
          "Internal service mutation exception caught.",
      },
      { status: 500 }
    );
  }
}