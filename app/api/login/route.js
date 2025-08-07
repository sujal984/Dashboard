import { PrismaClient } from "@/lib/generated/prisma";
import bcrypt from "bcryptjs";
import { NextResponse, NextRequest } from "next/server";
const prisma = new PrismaClient();

export async function POST(NextRequest) {
  try {
    const { email, mobile, password } = await NextRequest.json();

    const existingUser = await prisma.admin.findFirst({
      where: {
        OR: [{ email: email || undefined }, { mobile: mobile || undefined }],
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

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordCorrect) {
      return NextResponse(
        JSON.stringify({
          error: "Invalid password, Password galat hai bhai",
        }),
        { status: 401 }
      );
    }

    return NextResponse(
      JSON.stringify({
        message: "Login successful, ho gya bhai finally!",
        user: {
          id: existingUser.id,
          email: existingUser.email,
          firstName: existingUser.fname,
          lastName: existingUser.lname,
          phoneNumber: existingUser.mobile,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Login Error: Abhi nhi hua login", error);
    return NextResponse(
      JSON.stringify({
        error: "Kuch to gadbad hai, server error",
      }),
      { status: 500 }
    );
  }
}
