import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { UserRepository } from "@/lib/auth/user.repository";
import { TokenRepository } from "@/lib/auth/token.repository";
import { AuthService } from "@/lib/auth/auth.service";
import { after } from 'next/server'; 
import { MailerFactory } from "@/lib/emails/factory";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid identity array parameters." }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    
    // Inject dependencies into our service runtime container
    const userRepo = new UserRepository(db);
    const tokenRepo = new TokenRepository(db);
    const authService = new AuthService(userRepo, tokenRepo);

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const callbackUrl = await authService.generateMagicLinkPipeline(email, baseUrl);

    after(async () => {
    // This runs after the user receives their HTTP 200 OK status
      await MailerFactory.getMailer().sendDynamicEmail(
        {
          to: email.trim().toLowerCase(),
          subject: "Secure Authentication Vector Requested",
          templateName: "log-in",
          bindings: { 
            LoginLink: callbackUrl,
          },
        }
      )
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal operational failure." }, { status: 500 });
  }
}