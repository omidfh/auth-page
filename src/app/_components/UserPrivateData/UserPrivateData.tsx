import { FaBirthdayCake, FaGlobeAmericas, FaPhone } from "react-icons/fa";

import { HiIdentification, HiLocationMarker } from "react-icons/hi";
import Loader from "../Loader/Loader";
import styles from "../../dashboard/page.module.scss";
import { Location, User } from "@/app/types";

export default function UserPrivateData({
  user,
  loading,
}: {
  user: User;
  loading: boolean;
}) {
  const getFullAddress = (location: Location): string => {
    return `${location.street.number} ${location.street.name}, ${location.city}, ${location.state}, ${location.country}`;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US");
  };

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return null;
  }
  const dataToShow = [
    {
      name: "Telephone",
      data: user?.phone,
      icon: <FaPhone color="#0891b2" size={20} />,
      color: "rgba(6, 182, 212, 0.08)",
      borderColor: "#06b6d4",
      iconBg: "rgba(6, 182, 212, 0.15)",
    },
    {
      name: "Address",
      data: getFullAddress(user?.location),
      icon: <HiLocationMarker color="#db2777" size={22} />,
      color: "rgba(236, 72, 153, 0.08)",
      borderColor: "#ec4899",
      iconBg: "rgba(236, 72, 153, 0.15)",
    },
    {
      name: "Birthday ",
      data: formatDate(user?.dob?.date),
      icon: <FaBirthdayCake color="#16a34a" size={20} />,
      color: "rgba(34, 197, 94, 0.08)",
      borderColor: "#22c55e",
      iconBg: "rgba(34, 197, 94, 0.15)",
    },
    {
      name: "UUID",
      data: user?.login?.uuid,
      icon: <HiIdentification color="#4f46e5" size={22} />,
      color: "rgba(99, 102, 241, 0.08)",
      borderColor: "#6366f1",
      iconBg: "rgba(99, 102, 241, 0.15)",
    },
    {
      name: "Time Zone",
      data: `${user?.location?.timezone?.offset} - ${user?.location?.timezone?.description}`,
      icon: <FaGlobeAmericas color="#9333ea" size={20} />,
      color: "rgba(168, 85, 247, 0.08)",
      borderColor: "#a855f7",
      iconBg: "rgba(168, 85, 247, 0.15)",
    },
  ];
  return (
    <>
      {dataToShow.map((item) => (
        <div
          className={styles.infoCard}
          key={item.name}
          style={{
            backgroundColor: item.color,
            border: `1px solid ${item.borderColor}`,
          }}
        >
          <div className={styles.infoContent}>
            {item.icon}
            <div className={styles.infoLabel}>{item.name}</div>
          </div>
          <div className={styles.infoValue}>{item?.data}</div>
        </div>
      ))}
    </>
  );
}
