
import styles from "./DashboardOverview.module.css";

const stats = [
  {
    label: "New leads today",
    value: "12",
    change: "+3 this week",
    icon: "✦",
    tone: "green",
  },
  {
    label: "Waiting for response",
    value: "5",
    change: "Need your attention",
    icon: "◷",
    tone: "orange",
  },
  {
    label: "Urgent requests",
    value: "3",
    change: "High priority",
    icon: "!",
    tone: "red",
  },
  {
    label: "Follow-ups due",
    value: "8",
    change: "Due today",
    icon: "↗",
    tone: "blue",
  },
];

const urgentLeads = [
  {
    name: "Michael Anderson",
    service: "Emergency plumbing",
    time: "12 minutes ago",
    priority: "Urgent",
    status: "New",
  },
  {
    name: "Sarah Mitchell",
    service: "AC not cooling",
    time: "35 minutes ago",
    priority: "High",
    status: "Contacted",
  },
  {
    name: "James Wilson",
    service: "Water heater repair",
    time: "1 hour ago",
    priority: "High",
    status: "New",
  },
];

const activities = [
  {
    title: "New inquiry received",
    detail: "Michael Anderson · Emergency plumbing",
    time: "12 min ago",
    icon: "✦",
  },
  {
    title: "Lead status updated",
    detail: "Sarah Mitchell · Contacted",
    time: "35 min ago",
    icon: "✓",
  },
  {
    title: "Follow-up reminder",
    detail: "Contact James Wilson today",
    time: "1 hour ago",
    icon: "◷",
  },
];

export default function DashboardOverview() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.heading}>
        <div>
          <div className={styles.eyebrow}>YOUR BUSINESS OVERVIEW</div>
          <h1>Good morning</h1>
          <p>Here's what needs your attention today.</p>
        </div>

        <div className={styles.demoLabel}>SAMPLE DATA</div>
      </div>

      <section className={styles.statsGrid}>
        {stats.map((stat) => (
          <article className={styles.statCard} key={stat.label}>
            <div className={styles.statTop}>
              <span>{stat.label}</span>
              <div className={`${styles.statIcon} ${styles[stat.tone]}`}>
                {stat.icon}
              </div>
            </div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statChange}>{stat.change}</div>
          </article>
        ))}
      </section>

      <section className={styles.mainGrid}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Needs your attention</h2>
              <p>Customers who may need a response soon.</p>
            </div>
            <a href="/dashboard/leads">View all leads →</a>
          </div>

          <div className={styles.leadList}>
            {urgentLeads.map((lead) => (
              <div className={styles.leadRow} key={lead.name}>
                <div className={styles.leadAvatar}>
                  {lead.name.split(" ").map((part) => part[0]).join("")}
                </div>

                <div className={styles.leadInfo}>
                  <strong>{lead.name}</strong>
                  <span>{lead.service}</span>
                  <small>{lead.time}</small>
                </div>

                <div className={styles.leadMeta}>
                  <span
                    className={`${styles.priority} ${
                      lead.priority === "Urgent"
                        ? styles.urgent
                        : styles.high
                    }`}
                  >
                    {lead.priority}
                  </span>
                  <span className={styles.status}>{lead.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Recent activity</h2>
              <p>What's happening with your leads.</p>
            </div>
          </div>

          <div className={styles.activityList}>
            {activities.map((activity) => (
              <div className={styles.activityRow} key={activity.title}>
                <div className={styles.activityIcon}>{activity.icon}</div>
                <div className={styles.activityInfo}>
                  <strong>{activity.title}</strong>
                  <span>{activity.detail}</span>
                  <small>{activity.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.bottomPanel}>
        <div>
          <div className={styles.bottomIcon}>✦</div>
          <div>
            <h2>Your AI assistant is ready</h2>
            <p>
              Soon, your assistant will help identify missed opportunities
              and recommend the next best action for every lead.
            </p>
          </div>
        </div>
        <span className={styles.comingSoon}>COMING SOON</span>
      </section>
    </div>
  );
}
