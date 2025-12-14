import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import Label from "../../common/Label";
import VariableCard from "../VariableCard";
import AddVariableCard from "../AddVariableCard";
import AddVariableModal from "../AddVariableModal";

const VariableTable = ({ fisId, configData }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [variables, setVariables] = useState({});
    const [variableType, setVariableType] = useState("");

    useEffect(() => {
        if (!configData) {
            setLoading(true);
            return;
        }

        if (configData?.variables) {
            console.log(configData?.variables)
            setVariables(configData.variables);
            setLoading(false);
        }
    }, [configData]);

    const handleAddVariable = (newConfigData) => {
        setVariables(newConfigData.variables);
    };

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '200px'
            }}>
                Загрузка...
            </div>
        );
    }

    return (
        <div>
            <Label>Входные переменные</Label>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                width: '100%',
                gap: "20px",
                margin: "15px 0 30px 0"
            }}>
                {Object.entries(variables?.input || {}).map(([name, data]) => {
                    return (
                        <div key={name}>
                            <VariableCard
                                id={configData.id}
                                name={name}
                                secondName={data.second_name}
                                universe={data.universe}
                                terms={data.terms}
                            />
                        </div>
                    );
                })}
                <AddVariableCard onClick={() => {
                    setIsModalOpen(true);
                    setVariableType("input");
                }} />
            </div>
            <Label>Выходные переменные</Label>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                width: '100%',
                gap: "20px",
                margin: "15px 0 0 0"
            }}>
                {Object.entries(variables?.output || {}).map(([name, data]) => {
                    return (
                        <div key={name}>
                            <VariableCard
                                id={configData.id}
                                name={name}
                                secondName={data.second_name}
                                universe={data.universe}
                                terms={data.terms}
                            />
                        </div>
                    );
                })}
                <AddVariableCard onClick={() => {
                    setIsModalOpen(true);
                    setVariableType("output");
                }} />
            </div>
            <AddVariableModal
                isFitted={Object.values(variables.input).length !== 0 && Object.values(variables.input)[0]?.universe.length !== 0}
                isOpen={isModalOpen}
                onOk={handleAddVariable}
                onClose={() => setIsModalOpen(false)}
                fisId={fisId}
                variableType={variableType}
            />
        </div>
    );
};

export default VariableTable;