import { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { getVariable, deleteVariable } from "../../api/variableService";
import { useAnimation } from "../../contexts/AnimationContext";
import { useAuth } from "../../contexts/AuthContext";
import Title from "../common/Title";
import NameContainer from "./NameContainter/NameContainer";
import ButtonPanel from "./ButtonPanel/ButtonPanel";
import TermContainer from "./TermContainer";
import GraphPanel from "./GraphPanel";
import styles from "./VariablePage.module.css"
import { message } from "antd";

const VariablePage = () => {
    const { animationStage, setAnimationStage } = useAnimation();
    const location = useLocation();
    const navigate = useNavigate();
    const { variableName } = useParams();
    const { token } = useAuth();
    const fisId = location.state?.configId;
    const [variableData, setVariableData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await getVariable(token, fisId, variableName);
                const data = response.data;

                setVariableData({
                    ...data,
                    name: variableName,
                    fisId: fisId,
                });
            } catch (err) {
                console.error("Ошибка загрузки переменной:", err);
                setError("Не удалось загрузить данные переменной");
                setVariableData(null);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
        
        setAnimationStage('hidden');
        
        return () => {
            setVariableData(null);
        };
    }, [token, fisId, variableName]);

    useEffect(() => {
        console.log("variableData обновился:", variableData);
    }, [variableData])

    const handleNameChange = (oldName, newName) => {
        if (oldName !== newName) {
            const currentPath = window.location.pathname;
            const basePath = currentPath.split('/').slice(0, -1).join('/');
            const newPath = `${basePath}/${newName}`;
            
            navigate(newPath, {
                replace: true,
                state: {
                    configId: fisId
                }
            });
        }
    };

    const handleDelete = async () => {
        await deleteVariable(token, variableData.fisId, variableName);
        message.success("Переменная удалена");
        const pathname = location.pathname.split('/');
        navigate(`/configures/${pathname[2]}`, {
            state: {
                configId: fisId
            }
        })
    }

    if (loading) {
        return <div style={{ padding: '50px', textAlign: 'center' }}>Загрузка...</div>;
    }

    if (error) {
        return <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>{error}</div>;
    }

    if (!variableData) {
        return <div style={{ padding: '50px', textAlign: 'center' }}>Данные не найдены</div>;
    }

    return (
        <div className={styles.variable_page}>
            <button className={styles.button_prev} onClick={() => {
                const pathname = location.pathname.split('/');
                navigate(`/configures/${pathname[2]}`, {
                    state: {
                        configId: fisId
                    }
                })
            }}>
                Назад
            </button>
            <Title>ПЕРЕМЕНННАЯ</Title>
            <div style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "end",
                width: "100%"
            }}>
                <NameContainer 
                    variableData={variableData} 
                    setVariableData={setVariableData}
                    onNameChange={handleNameChange}
                />
                <ButtonPanel handleDelete={handleDelete} isFitted={variableData.universe.length !== 0} />
            </div>
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                width: '100%',
                paddingTop: '25px',
                flex: 1,
                minHeight: 0,
                gap: '30px',
                overflow: 'hidden',
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '300px',
                    height: '100%',
                    minHeight: 0,
                }}>
                    <TermContainer variableData={variableData} setVariableData={setVariableData} />
                </div>
                <GraphPanel variable={variableData} />
            </div>
        </div>
    );
};

export default VariablePage;