import { useEffect } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import styles from './Modal.module.css';


const Modal = ({ isOpen, onClose, children, title }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay} onClick={onClose}>
            <div className={styles.modal_content} onClick={e => e.stopPropagation()}>
                <div className={styles.modal_header}>
                    {title}
                    <button className={styles.modal_close} onClick={onClose}><CloseOutlined /></button>
                </div>
                <div className={styles.modal_body}>
                    {children}
                </div>
            </div>
        </div>
    );
};


export default Modal;