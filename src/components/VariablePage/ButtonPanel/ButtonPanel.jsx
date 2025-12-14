import { useState } from "react";
import styles from "./ButtonPanel.module.css";

const DeleteButton = ({ children, onClick }) => {
    return (
        <button className={styles.delete_button} onClick={onClick}>
            {children}
        </button>
    );
};

const DeleteVariableModal = ({ isFitted, isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите удалить переменную?
                    <br />
                    { isFitted ? (
                        <span className={styles.modal_warning}>
                            Настройки обучения будут удалены
                        </span>
                    ) : (<span></span>)}
                    
                </p>

                <div className={styles.modal_buttons}>
                    <button
                        className={styles.modal_cancel}
                        onClick={onCancel}
                    >
                        Отмена
                    </button>
                    <button
                        className={styles.modal_confirm}
                        onClick={onConfirm}
                    >
                        Ок
                    </button>
                </div>
            </div>
        </div>
    );
};

const ButtonPanel = ({ handleDelete, isFitted }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div
                style={{
                    display: "flex",
                    alignItems: "end",
                    gap: "15px",
                }}
            >
                <DeleteButton onClick={() => setIsModalOpen(true)}>
                    Удалить
                </DeleteButton>
            </div>

            <DeleteVariableModal
                isFitted={isFitted}
                isOpen={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                onConfirm={() => {
                    setIsModalOpen(false);
                    handleDelete();
                }}
            />
        </>
    );
};

export default ButtonPanel;
