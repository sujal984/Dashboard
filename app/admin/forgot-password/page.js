"use client";

import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import AuthLoader from "@/app/component/AuthLoader";
import Link from "next/link";

const ForgotPasswordPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();
      const { email } = form.getFieldsValue();

      console.log("Sending reset link to:", email);
      message.success("Password reset link sent to your email!");

      form.resetFields();
    } catch (error) {
      message.error("Failed to send reset link. Please check your email.");
      console.error("Forgot Password Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <AuthLoader />}
      <section className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
        <h1 className="text-3xl font-bold mb-6">Forgot Password</h1>
        <div className="w-full max-w-md bg-white p-6 shadow rounded-lg">
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                {
                  type: "email",
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input placeholder="Enter your registered email" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full">
                Send Reset Link
              </Button>
            </Form.Item>

            <div className="text-center">
              <Link href="/admin/login">Back to Login</Link>
            </div>
          </Form>
        </div>
      </section>
    </>
  );
};

export default ForgotPasswordPage;
