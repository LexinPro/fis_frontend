import { useState } from 'react';
import { createTerm } from '../../../api/termService';
import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../common/Button";
import Input from "../../common/Input";
import Label from "../../common/Label";
import Modal from "../../common/Modal";
import { useParams } from 'react-router-dom';
import styles from "./AddTermModal.module.css";

const ConfirmAddTermModal = ({ isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите добавить терм?
                    <br />
                    <span className={styles.modal_warning}>
                        Настройки обучения будут сброшены
                    </span>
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

const AddTermModal = ({ isOpen, onOk, onClose, fisId, isFitted }) => {
    const { token } = useAuth();
    const { variableName } = useParams();

    const [termData, setTermData] = useState({
        name: "",
        secondName: "",
    });

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const create = async () => {
        if (!termData.name) return;

        try {
            const response = await createTerm(
                token,
                fisId,
                variableName,
                termData.name,
                termData.secondName
            );

            if (onOk) {
                onOk(response.data);
            }

            setTermData({ name: "", secondName: "" });
            onClose();
        } catch (error) {
            console.error("Ошибка при создании терма:", error);
        }
    };

    const handleCreateClick = () => {
        if (!termData.name) return;

        if (isFitted) {
            setIsConfirmOpen(true);
        } else {
            create();
        }
    };

    const handleClose = () => {
        setTermData({ name: "", secondName: "" });
        setIsConfirmOpen(false);
        onClose();
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onClose={handleClose}
                title="Создание терма"
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "30px",
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <Label>Системное имя</Label>
                        <Input
                            value={termData.name}
                            onChange={e =>
                                setTermData({ ...termData, name: e.target.value })
                            }
                            placeholder="Только английские буквы, цифры и нижние подчеркивания"
                            mode="identifier"
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <Label>Естественное имя</Label>
                        <Input
                            value={termData.secondName}
                            onChange={e =>
                                setTermData({ ...termData, secondName: e.target.value })
                            }
                            placeholder="Любые символы"
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button
                            height="35px"
                            width="150px"
                            borderRadius="7px"
                            fontSize="16px"
                            onClick={handleCreateClick}
                            disabled={!termData.name}
                        >
                            Создать
                        </Button>
                    </div>
                </div>
            </Modal>

            <ConfirmAddTermModal
                isOpen={isConfirmOpen}
                onCancel={() => setIsConfirmOpen(false)}
                onConfirm={() => {
                    setIsConfirmOpen(false);
                    create();
                }}
            />
        </>
    );
};

export default AddTermModal;
