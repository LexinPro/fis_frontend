import { UnorderedListOutlined, UserOutlined, FileOutlined, LogoutOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

import { useAnimation } from '../../contexts/AnimationContext';
import SidebarButton from './SidebarButton';
import styles from './Sidebar.module.css';


const Sidebar = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const { animationStage } = useAnimation();

    return (
        <div className={`${styles.sidebar} ${animationStage === 'fulscreen' ? styles.sidebar_hidden : styles.sidebar_open}`}>
            <div className={styles.sidebar_top}>
                <SidebarButton icon={<UnorderedListOutlined />}  onClick={() => navigate('/configures')}>Конфигурации</SidebarButton>
                <SidebarButton icon={<FileOutlined />} onClick={() => navigate('/docs')}>Инструкция</SidebarButton>
            </div>
            <div className={styles.sidebar_bottom}>
                <SidebarButton icon={<LogoutOutlined />} onClick={() => {
                    logout();
                    navigate('/');
                }}>Выйти</SidebarButton>
            </div>
        </div>
    )
}


export default Sidebar;