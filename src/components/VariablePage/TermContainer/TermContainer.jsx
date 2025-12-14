import { useEffect, useState } from "react";
import { reorderTerms } from "../../../api/termService";
import { useAuth } from "../../../contexts/AuthContext";
import Label from "../../common/Label";
import AddTermCard from "../AddTermCard";
import AddTermModal from "../AddTermModal";
import EditTermModal from "../EditTermModal";
import TermCard from "../TermCard";
import styles from "./TermContainer.module.css";

const INSERT_POSITION = {
    ABOVE: "above",
    BELOW: "below",
};

const ConfirmReorderModal = ({ isOpen, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <p className={styles.modal_text}>
                    Вы уверены, что хотите изменить порядок термов?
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

const TermContainer = ({ variableData, setVariableData }) => {
    const { token } = useAuth();

    const isFitted = variableData?.universe?.length !== 0;

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const [terms, setTerms] = useState({});
    const [currentTerm, setCurrentTerm] = useState(null);

    const [draggedTerm, setDraggedTerm] = useState(null);
    const [dragOverTerm, setDragOverTerm] = useState(null);
    const [insertPosition, setInsertPosition] = useState(null);

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [pendingOrder, setPendingOrder] = useState(null);
    const [previousTerms, setPreviousTerms] = useState(null);

    useEffect(() => {
        if (!variableData) return;
        setTerms(variableData.terms ?? {});
    }, [variableData]);

    const saveTermsOrder = async (orderedTerms) => {
        const response = await reorderTerms(
            token,
            variableData.fisId,
            variableData.name,
            orderedTerms.map(t => t.name)
        );

        const newConfigData = response.data;

        if (variableData.name in newConfigData.variables.input) {
            setVariableData({
                ...newConfigData.variables.input[variableData.name],
                fisId: variableData.fisId,
                name: variableData.name
            });
        } else {
            setVariableData({
                ...newConfigData.variables.output[variableData.name],
                fisId: variableData.fisId,
                name: variableData.name
            });
        }
    };

    const handleAddTerm = (newConfigData) => {
        const source =
            variableData.name in newConfigData.variables.input
                ? newConfigData.variables.input
                : newConfigData.variables.output;

        const updated = source[variableData.name];
        setTerms(updated.terms);
        setVariableData({
            ...updated,
            fisId: variableData.fisId,
            name: variableData.name
        });
    };

    const handleEditTerm = (oldName, term) => {
        if (!term?.name) return;

        const newTerms = {};
        Object.entries(terms).forEach(([name, data]) => {
            if (name !== oldName) {
                newTerms[name] = data;
            } else {
                newTerms[term.name] = {
                    second_name: term.secondName || term.name,
                    membership_function: {
                        type: data.membership_function.type,
                        params: data.membership_function.params,
                    },
                };
            }
        });

        setTerms(newTerms);
    };

    const handleDeleteTerm = (newConfigData) => {
        const source =
            variableData.name in newConfigData.variables.input
                ? newConfigData.variables.input
                : newConfigData.variables.output;

        const updated = source[variableData.name];
        setTerms(updated.terms);
        setVariableData({
            ...updated,
            fisId: variableData.fisId,
            name: variableData.name
        });
    };

    const handleDragStart = (termName) => {
        setDraggedTerm(termName);
    };

    const handleDragOver = (e, targetName) => {
        e.preventDefault();

        const rect = e.currentTarget.getBoundingClientRect();
        const offsetY = e.clientY - rect.top;

        setDragOverTerm(targetName);
        setInsertPosition(
            offsetY < rect.height / 2
                ? INSERT_POSITION.ABOVE
                : INSERT_POSITION.BELOW
        );
    };

    const handleDrop = (targetName) => {
        if (!draggedTerm || draggedTerm === targetName) return;

        const entries = Object.entries(terms);
        const fromIndex = entries.findIndex(([n]) => n === draggedTerm);
        let toIndex = entries.findIndex(([n]) => n === targetName);

        if (fromIndex === -1 || toIndex === -1) return;

        if (insertPosition === INSERT_POSITION.BELOW) {
            toIndex += 1;
        }

        const reordered = [...entries];
        const [moved] = reordered.splice(fromIndex, 1);

        if (fromIndex < toIndex) toIndex -= 1;
        reordered.splice(toIndex, 0, moved);

        const newTerms = {};
        reordered.forEach(([name, data]) => {
            newTerms[name] = data;
        });

        if (isFitted) {
            setPreviousTerms(terms);
            setPendingOrder(reordered.map(([name, data]) => ({ name, data })));
            setTerms(newTerms);
            setIsConfirmOpen(true);
        } else {
            setTerms(newTerms);
            saveTermsOrder(reordered.map(([name, data]) => ({ name, data })));
        }

        setDraggedTerm(null);
        setDragOverTerm(null);
        setInsertPosition(null);
    };

    if (!variableData) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                    minHeight: "200px",
                }}
            >
                Ожидание данных переменной...
            </div>
        );
    }

    return (
        <>
            <Label>Термы</Label>

            <div className={styles.term_list}>
                {Object.entries(terms).map(([name, data]) => {
                    const showAbove =
                        dragOverTerm === name &&
                        insertPosition === INSERT_POSITION.ABOVE;

                    const showBelow =
                        dragOverTerm === name &&
                        insertPosition === INSERT_POSITION.BELOW;

                    return (
                        <div
                            key={name}
                            draggable
                            onDragStart={() => handleDragStart(name)}
                            onDragOver={(e) => handleDragOver(e, name)}
                            onDrop={() => handleDrop(name)}
                            className={styles.term_wrapper}
                        >
                            {showAbove && (
                                <div className={styles.drop_line_top} />
                            )}

                            <TermCard
                                name={name}
                                secondName={data.second_name}
                                functionType={data.membership_function?.type}
                                functionParams={data.membership_function?.params}
                                onClick={() => {
                                    setIsEditModalOpen(true);
                                    setCurrentTerm({
                                        name,
                                        secondName: data.second_name,
                                    });
                                }}
                            />

                            {showBelow && (
                                <div className={styles.drop_line_bottom} />
                            )}
                        </div>
                    );
                })}

                <AddTermCard onClick={() => setIsAddModalOpen(true)} />

                <AddTermModal
                    isFitted={isFitted}
                    isOpen={isAddModalOpen}
                    onOk={handleAddTerm}
                    onClose={() => setIsAddModalOpen(false)}
                    fisId={variableData.fisId}
                />

                <EditTermModal
                    isFitted={isFitted}
                    fisId={variableData.fisId}
                    isOpen={isEditModalOpen}
                    currentTerm={currentTerm}
                    onOk={{ handleEditTerm, handleDeleteTerm }}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        setCurrentTerm(null);
                    }}
                />
            </div>

            <ConfirmReorderModal
                isOpen={isConfirmOpen}
                onCancel={() => {
                    setTerms(previousTerms);
                    setIsConfirmOpen(false);
                }}
                onConfirm={() => {
                    saveTermsOrder(pendingOrder);
                    setIsConfirmOpen(false);
                }}
            />
        </>
    );
};

export default TermContainer;
