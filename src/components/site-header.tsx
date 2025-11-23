import Link from "next/link";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo} aria-hidden>
            <span className={styles.logoSpark} />
            <svg className={styles.logoGlyph} viewBox="0 0 24 24" fill="none">
              <path
                d="M5 9c0-2 1.5-3.5 3.5-3.5H11l1.5-1.5L14 5.5h2.5C18.5 5.5 20 7 20 9v3.5c0 2-1.5 3.5-3.5 3.5H13l-1.5 1.5L10 16H8.5C6.5 16 5 14.5 5 12.5V9Z"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.5"
                fill="rgba(255,255,255,0.08)"
              />
              <circle cx="9" cy="10" r="1.4" fill="#f5c243" />
              <circle cx="15" cy="10" r="1.4" fill="#f5c243" />
              <path d="M9 14h6" stroke="#f5c243" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
          <span>《Kubernetes小黄人工程师》</span>
        </Link>

        <div className={styles.actions}>
          <span className={styles.chip}>Seasoned by K8s Minions</span>
        </div>
      </div>
    </header>
  );
}
