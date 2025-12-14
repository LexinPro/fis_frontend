import styles from './AuthTab.module.css';



const AuthTab = ({ children, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`${styles.auth_tab} ${active ? styles.auth_tab_active : styles.auth_tab_inactive}`}
        >
            {children}
        </button>
    );
};


export default AuthTab;