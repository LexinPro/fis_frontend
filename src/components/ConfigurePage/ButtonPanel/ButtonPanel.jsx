import { useState } from "react";
import Button from "../../common/Button";
import styles from "./ButtonPanel.module.css";

/* ---------- Кнопка удаления ---------- */
const DeleteButton = ({ children, onClick }) => {
    return (
        <button className={styles.delete_button} onClick={onClick}>
            {children}
        </button>
    );
};

/* ---------- Модальное окно ---------- */
const ConfirmDeleteModal = ({ isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите удалить конфигурацию?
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

/* ---------- Основная панель ---------- */
const ButtonPanel = ({
    handleLoad,
    handleCopy,
    handleDelete
}) => {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    return (
        <>
            <div
                style={{
                    display: "flex",
                    alignItems: "end",
                    gap: "15px",
                }}
            >
                <Button
                    height="35px"
                    width="175px"
                    primary={false}
                    border="2px solid #2563EB"
                    fontSize="16px"
                    onClick={handleLoad}
                >
                    Загрузить данные
                </Button>

                <Button
                    height="35px"
                    width="175px"
                    primary={false}
                    border="2px solid #2563EB"
                    fontSize="16px"
                    onClick={handleCopy}
                >
                    Скопировать ключ
                </Button>

                <DeleteButton onClick={() => setIsDeleteModalOpen(true)}>
                    Удалить
                </DeleteButton>
            </div>

            <ConfirmDeleteModal
                isOpen={isDeleteModalOpen}
                onCancel={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    setIsDeleteModalOpen(false);
                    handleDelete();
                }}
            />
        </>
    );
};

export default ButtonPanel;
