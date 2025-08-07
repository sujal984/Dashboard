import { PrismaClient } from "@/lib/generated/prisma";

import { NextResponse, NextRequest } from "next/server";
const prisma = new PrismaClient();

export async function POST(NextRequest) {
  try {
    const { email } = await NextRequest.json();

    const existingUser = await prisma.admin.findFirst({
      where: {
        email: email,
      },
    });

    if (!existingUser) {
      return NextResponse(
        JSON.stringify({
          error: "User not found, Bhai user to hai hi nhi",
        }),
        { status: 404 }
      );
    }
    if (existingUser) {
      // Send email to the user
      // mine email sending logic here
    }
  } catch (error) {
    console.error("Email send  Error: Abhi nhi hui send", error);
    return NextResponse(
      JSON.stringify({
        error: "Kuch to gadbad hai, server error",
      }),
      { status: 500 }
    );
  }
}
