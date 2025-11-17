"use client";

import React from "react";
import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined
} from "@ant-design/icons";
import Link from "next/link";

const { Header, Sider, Content, Footer } = Layout;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider breakpoint="lg" collapsedWidth="0">
        <div
          style={{
            height: "64px",
            background: "rgba(255,255,255,0.2)",
            margin: "16px",
          }}
        />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <HomeOutlined />,
              label: <Link href="/">Home</Link>,
            },
            {
              key: "2",
              icon: <InfoCircleOutlined />,
              label: <Link href="/about">About</Link>,
            },
            {
              key: "3",
              icon: <PhoneOutlined />,
              label: <Link href="/contact">Contact</Link>,
            },
          ]}
        />
      </Sider>

      {/* Main right side */}
      <Layout>
        <Header
          style={{
            background: "#001529",
            padding: "0 24px",
            color: "white",
            fontSize: "20px",
            display: "flex",
            alignItems: "center",
          }}
        >
          Assignment 15 - Ant Design Layout
        </Header>

        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            background: "white",
          }}
        >
          <h1>Welcome to the Home Page</h1>
          <p>This is the content area.</p>
        </Content>

        <Footer style={{ textAlign: "center" }}>
          © {new Date().getFullYear()} Lionel — Assignment 15
        </Footer>
      </Layout>
    </Layout>
  );
}
