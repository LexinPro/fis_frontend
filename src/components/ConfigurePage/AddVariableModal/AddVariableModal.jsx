import { useState } from 'react';
import { createVariable } from '../../../api/variableService';
import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../common/Button";
import Input from "../../common/Input";
import Label from "../../common/Label";
import Modal from "../../common/Modal";
import styles from "./AddVariableModal.module.css";

const ConfirmAddVariableModal = ({ isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите добавить переменную?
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

const AddVariableModal = ({
    isOpen,
    onOk,
    onClose,
    fisId,
    variableType,
    isFitted
}) => {
    const { token } = useAuth();

    const [variableData, setVariableData] = useState({
        name: "",
        secondName: "",
    });

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const create = async () => {
        if (!variableData.name || !variableType) return;

        try {
            const response = await createVariable(
                token,
                fisId,
                variableData.name,
                variableData.secondName,
                variableType
            );

            if (onOk) {
                onOk(response.data);
            }

            setVariableData({ name: "", secondName: "" });
            onClose();
        } catch (error) {
            console.error("Ошибка при создании переменной:", error);
        }
    };

    const handleCreateClick = () => {
        if (!variableData.name) return;

        if (isFitted) {
            setIsConfirmOpen(true);
        } else {
            create();
        }
    };

    const handleClose = () => {
        setVariableData({ name: "", secondName: "" });
        setIsConfirmOpen(false);
        onClose();
    };

    return (
        <>
            <Modal
                isOpen={isOpen}
                onClose={handleClose}
                title={`Создание ${variableType === 'input' ? 'входной' : 'выходной'} переменной`}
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
                            value={variableData.name}
                            onChange={e =>
                                setVariableData({
                                    ...variableData,
                                    name: e.target.value
                                })
                            }
                            mode="identifier"
                            placeholder="Только английские буквы, цифры и нижние подчеркивания"
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <Label>Естественное имя</Label>
                        <Input
                            value={variableData.secondName}
                            onChange={e =>
                                setVariableData({
                                    ...variableData,
                                    secondName: e.target.value
                                })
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
                            disabled={!variableData.name}
                        >
                            Создать
                        </Button>
                    </div>
                </div>
            </Modal>

            <ConfirmAddVariableModal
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

export default AddVariableModal;
