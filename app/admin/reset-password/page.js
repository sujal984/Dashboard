"use client";

import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import AuthLoader from "@/app/component/AuthLoader";
import Link from "next/link";

const ResetPasswordPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await form.validateFields();

      const { password } = form.getFieldsValue();

      // TODO: Replace with real API call and token handling
      console.log("Resetting password to:", password);

      message.success("Password reset successfully!");
      form.resetFields();
    } catch (error) {
      message.error("Failed to reset password. Please try again.");
      console.error("Reset Password Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const validateConfirmPassword = ({ getFieldValue }) => ({
    validator(_, value) {
      if (!value || getFieldValue("password") === value) {
        return Promise.resolve();
      }
      return Promise.reject(new Error("Passwords do not match"));
    },
  });

  return (
    <>
      {loading && <AuthLoader />}
      <section className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
        <h1 className="text-3xl font-bold mb-6">Reset Password</h1>
        <div className="w-full max-w-md bg-white p-6 shadow rounded-lg">
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
          >
            <Form.Item
              label="New Password"
              name="password"
              rules={[
                { required: true, message: "Please enter a new password" },
                { min: 6, message: "Password must be at least 6 characters" },
              ]}
              hasFeedback
            >
              <Input.Password placeholder="Enter new password" />
            </Form.Item>

            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Please confirm your password" },
                validateConfirmPassword,
              ]}
              hasFeedback
            >
              <Input.Password placeholder="Confirm new password" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full">
                Reset Password
              </Button>
            </Form.Item>

            <div className="text-center">
              <Link href="/admin/login" className="text-blue-500">
                Back to Login
              </Link>
            </div>
          </Form>
        </div>
      </section>
    </>
  );
};

export default ResetPasswordPage;
