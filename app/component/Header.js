"use client";
import React, { useEffect, useRef } from "react";
import ThemeToggle from "../helper/ThemeToggler";
import { Button, Avatar, Drawer, Dropdown } from "antd";
import { GoSidebarCollapse, GoSidebarExpand } from "react-icons/go";
import Link from "next/link";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import data from "../dummydata/full_dashboard_dummy_data.json";
import { CgProfile } from "react-icons/cg";
import { RiUserSettingsLine } from "react-icons/ri";
import { RiLogoutBoxRLine } from "react-icons/ri";
import { MdLightMode } from "react-icons/md";
import { usePathname } from "next/navigation";
function HeaderComponent({ setCollapsed, collapsed }) {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [openDopdown, setOpenDropdown] = useState(false);
  const avatarRef = useRef(null);
  const pathname = usePathname();
  const links = [
    {
      id: 1,
      title: "Home",
      url: "/",
    },
    {
      id: 2,
      title: "About",
      url: "/about",
    },
    {
      id: 3,
      title: "Contact",
      url: "/contact",
    },
  ];
  const handleLogout = () => {
    localStorage.removeItem("user");
    setOpenDropdown(false);
    router.push("/admin/login");
  };
  const items = [
    {
      key: "1",
      label: `${data.users.users[0].name} `,
      icon: (
        <Avatar
          size="small"
          src={data.users.users[0].avatar}
          alt={data.users.users[0].name[0]}
        >
          {data.users.users[0].name[0].toUpperCase()}
        </Avatar>
      ),
    },
    { type: "divider" },
    {
      key: "2",
      label: "Profile Settings",
      icon: <RiUserSettingsLine className="iconSize2 " />,
    },
    {
      key: "3",
      label: "Account Preferences",
      icon: <UserOutlined className="iconSize2 " />,
    },
    {
      key: "4",
      label: "Theme Customization",
      icon: <MdLightMode className="iconSize2 " />,
    },
    {
      key: "5",
      label: "Logout",
      icon: <RiLogoutBoxRLine className="iconSize2 " />,
      onClick: () => {
        handleLogout();
      },
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
  return (
    <>
      <header>
        <div className="flex justify-between items-center ">
          <Button type="text" onClick={() => setCollapsed(true)}>
            {collapsed ? (
              <GoSidebarExpand className="iconSize " />
            ) : (
              <GoSidebarCollapse className="iconSize " />
            )}
          </Button>

          <div className="flex justify-center items-center ">
            <div className="hidden md:flex items-center gap-2">
              {links.map((link) => (
                <div key={link.id}>
                  <Button type="link">
                    <Link
                      href={link.url}
                      className="flex items-center gap-2 font-16"
                    >
                      {link.title}
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
            <div className="flex md:hidden">
              <Button
                type="text"
                onClick={() => setDrawerVisible(true)}
                className="block md:hidden  gap-2 "
              >
                <MenuOutlined className="iconSize " />
              </Button>
            </div>
            <div>
              <Avatar
                ref={avatarRef}
                icon={<UserOutlined className="iconSize " />}
                className="cursor-pointer"
                onClick={() => {
                  setOpenDropdown(!openDopdown);
                  useEffect(() => {
                    document.addEventListener("click", () => {
                      setOpenDropdown(false);
                    });
                  });
                }}
              />
              <Dropdown
                placement="bottomLeft"
                menu={{ items }}
                trigger={["click"]}
                open={openDopdown}
              ></Dropdown>
            </div>
          </div>
        </div>
      </header>
      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        <ThemeToggle />
        {links.map((link) => (
          <Button
            key={link.id}
            type="link"
            className="block w-full text-left mb-2"
            onClick={() => setDrawerVisible(false)}
          >
            <Link href={link.url}>{link.title}</Link>
          </Button>
        ))}
      </Drawer>
    </>
  );
}

export default HeaderComponent;
