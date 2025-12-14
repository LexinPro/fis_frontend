import AuthTab from '../AuthTab'
import styles from './AuthTabs.module.css';


const AuthTabs = ({ activeTab, onChange }) => {
    return (
        <div className={styles.auth_tabs}>
            <AuthTab 
                active={activeTab === 'login'} 
                onClick={() => onChange('login')}
            >
                ВХОД
            </AuthTab>
            <AuthTab 
                active={activeTab === 'register'} 
                onClick={() => onChange('register')}
            >
                РЕГИСТРАЦИЯ
            </AuthTab>
        </div>
    );
}

export default AuthTabs