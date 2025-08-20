import React from "react";
import styles from "../../../dashboard/page.module.scss";
import { Name, User } from "@/app/types";
import Image from "next/image";
import { FaPhone, FaUser } from "react-icons/fa6";
import UserSingleDataItem from "../userSingleDataItem/UserSingleDataItem";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { IoEarthSharp } from "react-icons/io5";

interface UserData {
  user: User;
}

export default function UserInfo({ user }: UserData) {
  const getFullName = (name: Name): string => {
    return `${name.title} ${name.first} ${name.last}`;
  };

  const dataToShow = [
    {
      name: "id",
      data: user.id.value,
      icon: <FaUser color="#7c3aed" />,
      color: "rgba(139, 92, 246, 0.1)",
      borderColor: "#8b5cf6",
    },
    {
      name: "email",
      data: user.email,
      icon: <MdOutlineAlternateEmail color="#2563eb" />,
      color: "rgba(59, 130, 246, 0.1)",
      borderColor: "#3b82f6",
    },
    {
      name: "number",
      data: user.cell,
      icon: <FaPhone color="#059669" />,
      color: "rgba(16, 185, 129, 0.1)",
      borderColor: "#10b981",
    },
    {
      name: "nationality",
      data: user.location.country,
      icon: <IoEarthSharp color="#965505" />,
      color: "rgba(185, 129, 16, 0.1)",
      borderColor: "#b96210",
    },
  ];

  return (
    <div className={styles.welcomeSection}>
      <div className={styles.userAvatar}>
        <Image
          src={user?.picture?.large}
          alt={getFullName(user?.name)}
          className={styles.avatarImage}
          width={250}
          height={250}
          quality={100}
        />
      </div>

      <div className={styles.welcomeContent}>
        <h2 className={styles.welcomeTitle}>{getFullName(user?.name)}</h2>

        <div className={styles.userMeta}>
          {dataToShow.map((item) => (
            <UserSingleDataItem
              data={item.data ?? ""}
              key={item.name}
              title={item.name}
              color={item.color}
              borderColor={item.borderColor}
            >
              {item.icon}
            </UserSingleDataItem>
          ))}
        </div>
      </div>
    </div>
  );
}
