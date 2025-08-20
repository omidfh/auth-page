import React from "react";
import Button from "../../Button/Button";
import styles from "../../../dashboard/page.module.scss";
import { FiLogOut } from "react-icons/fi";

export default function DashboardHeader({
  handleLogout,
  userName,
}: {
  handleLogout: () => void;
  userName: string;
}) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.title}>Dashboard</h1>
        <h3>Welcome back {userName} !</h3>
        <Button
          onClick={handleLogout}
          className={`${styles.logoutButton} ${styles.withIcon}`}
        >
          <FiLogOut size={16} />
          Logout
        </Button>
      </div>
    </header>
  );
}
