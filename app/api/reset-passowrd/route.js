import { PrismaClient } from "@/lib/generated/prisma";
import bcrypt from "bcryptjs";
import { NextResponse, NextRequest } from "next/server";
const prisma = new PrismaClient();

export async function POST(NextRequest) {
  try {
    const { password } = await NextRequest.json();
    const existingUser = await prisma.admin.findFirst({
      where: {
        email: NextRequest.headers.get("email"),
      },
    });

    const isSameAsOldPassword = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (isSameAsOldPassword) {
      return NextResponse(
        JSON.stringify({
          error:
            "Password cannot be same as old password, Bhai pehle Jaisa nhi rakh sakte",
        }),
        { status: 401 }
      );
    }
    if (!isSameAsOldPassword) {
      await prisma.admin.update({
        where: {
          id: existingUser.id,
        },
        data: {
          password: hashedPassword,
        },
      });
    }
    return NextResponse(
      JSON.stringify({
        message: "Reset password successful, ho gya bhai finally!",
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Password reset  Error: Abhi nhi hua ", error);
    return NextResponse(
      JSON.stringify({
        error: "Kuch to gadbad hai, server error",
      }),
      { status: 500 }
    );
  }
}
