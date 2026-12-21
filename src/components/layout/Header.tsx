
import styles from "./Header.module.css";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.breadcrumb}>
        <span>Workspace</span>
        <span className={styles.divider}>/</span>
        <strong>{title}</strong>
      </div>

      <div className={styles.actions}>
        <span className={styles.description}>
          Your business at a glance
        </span>

        <button
          type="button"
          className={styles.notification}
          aria-label="Notifications"
        >
          ♧
          <span className={styles.notificationDot} />
        </button>

        <div className={styles.avatar}>CR</div>
      </div>
    </header>
  );
}
