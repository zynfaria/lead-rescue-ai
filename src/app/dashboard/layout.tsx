
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import styles from "./layout.module.css";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.dashboard}>
      <Sidebar />

      <div className={styles.main}>
        <Header title="Overview" />
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}
