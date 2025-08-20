"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import DashboardHeader from "../_components/dashboard/header/DashboardHeader";
import UserInfo from "../_components/dashboard/userInfo/UserInfo";
import Loader from "../_components/Loader/Loader";
import UserPrivateData from "../_components/UserPrivateData/UserPrivateData";
import { User } from "../types";
import styles from "./page.module.scss";

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    startTransition(() => {
      try {
        const userData = localStorage.getItem("user");
        if (userData) {
          const parsedUser: User = JSON.parse(userData);
          setUser(parsedUser);
        } else {
          router.push("/auth");
          return;
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
        router.push("/auth");
        return;
      }
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/auth");
  };

  if (isPending) {
    return <Loader />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <DashboardHeader handleLogout={handleLogout} userName={user.name.first} />

      <main className={styles.main}>
        <UserInfo user={user} />
        <div className={styles.userInfo}>
          <h3 className={styles.sectionTitle}>Personal Data</h3>
          <div className={styles.infoGrid}>
            <UserPrivateData user={user} loading={isPending} />
          </div>
        </div>
      </main>
    </div>
  );
}
