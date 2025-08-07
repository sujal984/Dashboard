"use client";

import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import AuthLoader from "@/app/component/AuthLoader";
import Link from "next/link";

const LoginPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      await form.validateFields();

      const values = form.getFieldsValue();
      const { username, password } = values;

      const payload = {
        email: username,
        mobile: username,
        password: password,
      };

      message.success("Login successful!");
      console.log("Login Payload:", payload);

      form.resetFields();
    } catch (error) {
      message.error("Login failed. Please check your credentials.");
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const validateUsername = (_, value) => {
    if (!value) {
      return Promise.reject(
        new Error("Please enter your email or mobile number")
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (emailRegex.test(value) || phoneRegex.test(value)) {
      return Promise.resolve();
    }

    return Promise.reject(
      new Error("Enter a valid email or 10-digit mobile number")
    );
  };

  return (
    <>
      {loading && <AuthLoader />}
      <section className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        <div className="w-full max-w-md bg-white p-6 shadow rounded-lg">
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleLogin}
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[{ validator: validateUsername }]}
            >
              <Input placeholder="Enter email or mobile number" />
            </Form.Item>
            <div className="relative">
              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please enter your password" },
                ]}
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>
              <Link
                href="/admin/forgot-password"
                className="absolute right-0 top-15"
              >
                Forgot Password?
              </Link>
            </div>
            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full mt-2">
                Login
              </Button>
            </Form.Item>
            <Link href="/admin/register">Not Registered? Register</Link>
          </Form>
        </div>
      </section>
    </>
  );
};

export default LoginPage;
