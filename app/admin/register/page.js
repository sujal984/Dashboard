"use client";

import React, { useState } from "react";
import { Form, Button, Input, message } from "antd";
import AuthLoader from "@/app/component/AuthLoader";
import axios from "axios";
// import { useRouter } from "next/router";
import Link from "next/link";

const RegistrationPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  //   const router = useRouter();

  const handleRegistration = async () => {
    try {
      setLoading(true);
      await form.validateFields();

      const values = form.getFieldsValue();

      const payload = {
        fname: values.fname,
        lname: values.lname,
        email: values.email,
        password: values.password,
        mobile: values.mobile,
      };
      try {
        const response = await axios.post("/api/register", payload);
        message.success("Registration successful!");
        console.log(response.data);
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: `${payload.fname} ${payload.lname}`,
            email: payload.email,
            phoneNumber: payload.mobile,
          })
        );
        // router.push("admin/login");
      } catch (error) {
        message.error("Error while registering user");
        console.error("Registration error:", error);
        setLoading(false);
      }

      form.resetFields();
    } catch (error) {
      message.error("Error while registering user");
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegistrationFailed = (error) => {
    return (
      <>
        <div className="flex items-center justify-center h-screen">
          <Result
            status="error"
            title="Registration Failed"
            subTitle={error.message}
            extra={
              <Button type="primary" onClick={() => {}}>
                Try Again
              </Button>
            }
          />
        </div>
      </>
    );
  };

  return (
    <>
      {loading && <AuthLoader />}
      <section className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
        <h1 className="text-3xl font-bold mb-6">Register</h1>
        <div className="w-full max-w-md bg-white p-6 shadow rounded-lg">
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleRegistration}
            onFinishFailed={handleRegistrationFailed}
          >
            <Form.Item
              label="First Name"
              name="fname"
              rules={[
                { required: true, message: "Please input your first name!" },
                {
                  pattern: /^[A-Za-z]+$/,
                  message: "Please enter a valid first name",
                },
              ]}
            >
              <Input placeholder="First Name" autoComplete="on" />
            </Form.Item>

            <Form.Item
              label="Last Name"
              name="lname"
              rules={[
                { required: true, message: "Please input your last name!" },
                {
                  pattern: /^[A-Za-z]+$/,
                  message: "Please enter a valid last name",
                },
              ]}
            >
              <Input placeholder="Last Name" autoComplete="on" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                {
                  type: "email",
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input placeholder="Email" autoComplete="on" />
            </Form.Item>

            <Form.Item
              label="Mobile Number"
              name="mobile"
              rules={[
                { required: true, message: "Please input your mobile number!" },
                {
                  pattern: /^[0-9]{10}$/,
                  message: "Please enter a valid 10-digit mobile number",
                },
              ]}
            >
              <Input
                placeholder="Mobile Number"
                maxLength={10}
                autoComplete="on"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
                {
                  min: 8,
                  message: "Password must be at least 8 characters long",
                },
              ]}
            >
              <Input.Password placeholder="Password" autoComplete="on" />
            </Form.Item>

            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Please confirm your password!" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password
                placeholder="Confirm Password"
                autoComplete="on"
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full">
                Register
              </Button>
            </Form.Item>
            <Link href="/admin/login">Already Registered? Login</Link>
          </Form>
        </div>
      </section>
    </>
  );
};

export default RegistrationPage;
