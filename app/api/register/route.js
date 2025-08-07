import { PrismaClient } from "@/lib/generated/prisma";
import bcrypt from "bcryptjs";
import { NextResponse, NextRequest } from "next/server";

const prisma = new PrismaClient();

export async function POST(NextRequest) {
  const salt = await bcrypt.genSalt(10);

  try {
    const data = await NextRequest.json();
    const { fname, lname, email, password, mobile } = data;

    const existingUser = await prisma.admin.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse(
        JSON.stringify({
          error: "User already exists, pehlse se hi hai kya kr raha hai",
        }),
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = await prisma.admin.create({
      data: {
        fname,
        lname,
        email,
        password: hashedPassword,
        mobile,
      },
    });

    return NextResponse(
      JSON.stringify({
        message: "User registered successfully, oye ban gya oye",
        user: {
          id: admin.id,
          email: admin.email,
          fName: admin.fname,
          lName: admin.lname,
          mobile: admin.mobile,
        },
      }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration Error: Abhi bana nhi hai ", error);
    return NextResponse(
      JSON.stringify({ error: "Something went wrong, kuch to galat hua hai" }),
      { status: 500 }
    );
  }
}
