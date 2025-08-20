import React, { ReactNode } from "react";
import styles from "../../../dashboard/page.module.scss";

export default function UserSingleDataItem({
  data,
  title,
  children,
  color,
  borderColor,
}: {
  data: string | number;
  children: ReactNode;
  title: string;
  color: string;
  borderColor: string;
}) {
  return (
    <div
      className={styles.singleInfo}
      style={{ backgroundColor: color, border: `1px solid ${borderColor}` }}
    >
      {children}
      <div className={styles.singleInfoTitle}>
        {/* <p>{title.toUpperCase()} :</p> */}
        <p>{data}</p>
      </div>
    </div>
  );
}
