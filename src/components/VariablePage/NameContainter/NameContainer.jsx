import { useAuth } from "../../../contexts/AuthContext";
import { updateVariable } from "../../../api/variableService";
import Input from "../../common/Input";
import Label from "../../common/Label";
import { useState, useEffect } from "react";

const NameContainer = ({ variableData, setVariableData, onNameChange }) => {
    const { token } = useAuth();
    const [localData, setLocalData] = useState({
        name: "",
        second_name: ""
    });
    const [isSaving, setIsSaving] = useState(false);
    const [originalData, setOriginalData] = useState({});

    useEffect(() => {
        if (variableData) {
            const initialData = {
                name: variableData.name || "",
                second_name: variableData.second_name || ""
            };
            setLocalData(initialData);
            setOriginalData(initialData);
        }
    }, [variableData]);

    const handleBlur = async (field) => {
        if (localData[field] === originalData[field]) {
            return;
        }

        try {
            setIsSaving(true);
            
            const updateData = {
                name: localData.name,
                second_name: localData.second_name
            };
            
            console.log("Отправка данных:", {
                token, 
                fisId: variableData.fisId, 
                oldName: variableData.name, 
                updateData
            });
            
            const response = await updateVariable(
                token, 
                variableData.fisId, 
                variableData.name,
                updateData
            );
            
            console.log("Ответ сервера:", response);
            
            // Проверяем, изменилось ли имя
            const nameChanged = localData.name !== originalData.name;
            
            if (setVariableData) {
                setVariableData(prev => ({
                    ...prev,
                    ...updateData
                }));
            }
            
            setOriginalData(localData);
            
            // Если имя изменилось, вызываем функцию перенаправления
            if (nameChanged && onNameChange) {
                onNameChange(variableData.name, localData.name);
            }
            
        } catch (error) {
            console.error("Ошибка обновления переменной:", error);
            
            setLocalData(originalData);
            
            alert("Не удалось сохранить изменения: " + (error.message || "Неизвестная ошибка"));
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (field, value) => {
        setLocalData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            gap: '20px',
            marginTop: '50px'
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                width: '275px',
                gap: '5px'
            }}>
                <Label fontSize="18px">Естественное название</Label>
                <Input
                    placeholder="Естественное имя"
                    value={localData.second_name || ""}
                    onChange={(e) => handleChange("second_name", e.target.value)}
                    onBlur={() => handleBlur("second_name")}
                    disabled={isSaving}
                />
            </div>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                width: '275px',
                gap: '5px'
            }}>
                <Label fontSize="18px">Системное название</Label>
                <Input
                    placeholder="Системное имя"
                    value={localData.name || ""}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    mode="identifier"
                    disabled={isSaving}
                />
            </div>
        </div>
    );
};

export default NameContainer;