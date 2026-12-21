
"use client";

import styles from "./Sidebar.module.css";

const navigation = [
  { label: "Overview", icon: "⌂", href: "/dashboard" },
  { label: "All Leads", icon: "▤", href: "/dashboard/leads" },
  { label: "Inbox", icon: "✉", href: "/dashboard/inbox" },
  { label: "Follow-ups", icon: "◷", href: "/dashboard/follow-ups" },
  { label: "Reports", icon: "▥", href: "/dashboard/reports" },
];

export default function Sidebar() {
  return (
    <aside className={styles["sidebar"]}>
      <div className={styles["sidebar-brand"]}>
        <div className={styles["brand-logo"]}>L</div>
        <div>
          <div className={styles["brand-name"]}>Lead Rescue</div>
          <div className={styles["brand-caption"]}>
            AI BUSINESS ASSISTANT
          </div>
        </div>
      </div>

      <div className={styles["sidebar-section-label"]}>
        WORKSPACE
      </div>

      <nav className={styles["sidebar-nav"]}>
        {navigation.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            className={`${styles["sidebar-link"]} ${
              index === 0 ? styles.active : ""
            }`}
          >
            <span className={styles["sidebar-icon"]}>
              {item.icon}
            </span>
            <span>{item.label}</span>

            {item.label === "Inbox" && (
              <span className={styles["sidebar-count"]}>2</span>
            )}
          </a>
        ))}
      </nav>

      <div className={styles["sidebar-bottom"]}>
        <div className={styles["assistant-card"]}>
          <div className={styles["assistant-symbol"]}>✦</div>
          <strong>Your AI assistant</strong>
          <p>Helping you stay on top of every customer.</p>

          <span className={styles["assistant-status"]}>
            <span className={styles["status-dot"]} />
            Ready to help
          </span>
        </div>

        <a
          href="/dashboard/settings"
          className={styles["sidebar-link"]}
        >
          <span className={styles["sidebar-icon"]}>⚙</span>
          <span>Settings</span>
        </a>

        <div className={styles["sidebar-profile"]}>
          <div className={styles["profile-avatar"]}>CR</div>
          <div>
            <strong>Your Business</strong>
            <span>Owner account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
