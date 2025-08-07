"use client";
import React, { useState } from "react";
import HeaderComponent from "./component/Header";
import FooterComponent from "./component/Footer";
import SidebarComponent from "./component/Sidebar";
import { useScreenSize } from "./hooks/useScreenSize";
import { Layout } from "antd";

const { Header, Content, Footer, Sider } = Layout;

export default function App() {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        breakpoint="lg"
        collapsedWidth="80"
        collapsible
        collapsed={collapsed}
        trigger={null}
      >
        <SidebarComponent collapsed={collapsed} />
      </Sider>
      <Layout>
        <Header>
          <HeaderComponent setCollapsed={setCollapsed} collapsed={collapsed} />
        </Header>
        <Content style={{ margin: "24px 16px 0" }}>
          {/* Your Page Content Goes Here */}
        </Content>
        <Footer style={{ textAlign: "center" }}>
          <FooterComponent />
        </Footer>
      </Layout>
    </Layout>
  );
}
