import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
import { useAuth } from "../../../contexts/AuthContext";
import { deleteTerm, updateTerm } from '../../../api/termService';
import Button from "../../common/Button";
import Input from "../../common/Input";
import Label from "../../common/Label";
import Modal from "../../common/Modal";
import styles from "./EditTermModal.module.css";

const DeleteButton = ({ children, onClick }) => {
    return (
        <button className={styles.delete_button} onClick={onClick}>
            {children}
        </button>
    );
};

/* ===== МОДАЛКА УДАЛЕНИЯ ТЕРМА ===== */
const DeleteTermModal = ({ isOpen, isFitted, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите удалить терм?
                    <br />
                    {isFitted ? (
                        <span className={styles.modal_warning}>
                            Настройки обучения будут удалены
                        </span>
                    ) : (
                        <span></span>
                    )}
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

const EditTermModal = ({
    isOpen,
    onOk,
    onClose,
    currentTerm,
    fisId,
    isFitted
}) => {
    const { token } = useAuth();
    const { variableName } = useParams();

    const [name, setName] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [termData, setTermData] = useState({
        name: "",
        secondName: "",
    });

    const handleEdit = async () => {
        if (!termData.name) return;

        if (!termData.secondName) {
            setTermData(prev => ({ ...prev, secondName: prev.name }));
        }

        await updateTerm(
            token,
            fisId,
            variableName,
            name,
            {
                name: termData.name,
                second_name: termData.secondName
            }
        );

        onOk.handleEditTerm(name, termData);
        handleClose();
    };

    const handleDelete = async () => {
        const response = await deleteTerm(
            token,
            fisId,
            variableName,
            termData.name
        );

        onOk.handleDeleteTerm(response.data);
        handleClose();
    };

    const handleClose = () => {
        onClose();
        setIsDeleteModalOpen(false);
        setTermData({
            name: "",
            secondName: "",
        });
    };

    useEffect(() => {
        if (currentTerm) {
            setTermData({
                name: currentTerm.name,
                secondName: currentTerm.secondName
            });
            setName(currentTerm.name);
        }
    }, [currentTerm]);

    return (
        <>
            <Modal
                isOpen={isOpen}
                onClose={handleClose}
                title="Редактирование терма"
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "end",
                        gap: "30px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px",
                            width: "100%",
                        }}
                    >
                        <Label>Системное имя</Label>
                        <Input
                            value={termData.name}
                            onChange={(e) =>
                                setTermData(prev => ({
                                    ...prev,
                                    name: e.target.value
                                }))
                            }
                            mode="identifier"
                        />
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px",
                            width: "100%",
                        }}
                    >
                        <Label>Естественное имя</Label>
                        <Input
                            value={termData.secondName}
                            onChange={(e) =>
                                setTermData(prev => ({
                                    ...prev,
                                    secondName: e.target.value
                                }))
                            }
                        />
                    </div>

                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            justifyContent: "end",
                            width: "50%",
                        }}
                    >
                        <Button
                            height="35px"
                            fontSize="16px"
                            onClick={handleEdit}
                        >
                            Сохранить
                        </Button>

                        <DeleteButton
                            onClick={() => setIsDeleteModalOpen(true)}
                        >
                            Удалить
                        </DeleteButton>
                    </div>
                </div>
            </Modal>

            <DeleteTermModal
                isOpen={isDeleteModalOpen}
                isFitted={isFitted}
                onCancel={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    setIsDeleteModalOpen(false);
                    handleDelete();
                }}
            />
        </>
    );
};

export default EditTermModal;
