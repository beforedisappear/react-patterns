import { Link, useLocation } from 'react-router-dom';
import styles from './header.module.css';

export const Header = () => {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.headerTitle}>Anti-patterns</h1>
        <nav className={styles.headerNav}>
          <Link 
            to="/board" 
            className={`${styles.navLink} ${location.pathname === '/board' ? styles.active : ''}`}
          >
            Board
          </Link>
          <Link 
            to="/users" 
            className={`${styles.navLink} ${location.pathname === '/users' ? styles.active : ''}`}
          >
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
};
