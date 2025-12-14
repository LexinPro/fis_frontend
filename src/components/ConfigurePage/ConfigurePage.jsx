import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { message } from "antd";
import Papa from "papaparse";
import { getOne, fitConfig, deleteConfig } from "../../api/fisService";
import { useAnimation } from "../../contexts/AnimationContext";
import { useAuth } from "../../contexts/AuthContext";
import Button from "../common/Button";
import Title from "../common/Title";
import ButtonPanel from "./ButtonPanel";
import NameContainer from "./NameContainter";
import ConfigureTabs from "./ConfigureTabs";
import VariableTable from "./VariableTable";
import RuleTable from "./RuleTable";
import Modal from "../common/Modal";
import styles from "./ConfigurePage.module.css";

const InfoModal = ({ isOpen, text, onClose }) => {
    if (!isOpen) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Ошибка">
            <div className={styles.info_modal_content}>
                <p className={styles.info_modal_text}>{text}</p>
                <Button
                    height="35px"
                    width="120px"
                    fontSize="16px"
                    onClick={onClose}
                >
                    Ок
                </Button>
            </div>
        </Modal>
    );
};

const ConfigurePage = () => {
    const { animationStage, setAnimationStage } = useAnimation();
    const location = useLocation();
    const navigate = useNavigate();
    const fileInputRef = useRef();
    const { token, removeFisId } = useAuth();

    const [activeTab, setActiveTab] = useState("variables");
    const [configData, setConfigData] = useState({});

    const [infoModalOpen, setInfoModalOpen] = useState(false);
    const [infoText, setInfoText] = useState("");

    const showInfo = (text) => {
        setInfoText(text);
        setInfoModalOpen(true);
    };

    const fetchOneConfig = async () => {
        const configData = (await getOne(token, location?.state?.configId)).data;
        configData.secondName = configData.second_name;
        setConfigData(configData);
        document.title = configData.secondName;
    };

    const fileInputChange = (e) => {
        const fit = async () => {
            try {
                const response = await fitConfig(token, configData.id, data);
                setConfigData(response.data);
            } catch {
                showInfo("Ошибка обучения");
            }
        };

        let data;
        const file = e.target.files[0];

        Papa.parse(file, {
            header: false,
            skipEmptyLines: true,
            dynamicTyping: true,
            complete: (result) => {
                data = result.data;
                const headers = data[0];
                const variableNames = [
                    ...Object.keys(configData.variables.input),
                    ...Object.keys(configData.variables.output),
                ];

                for (const variableName of variableNames) {
                    if (!headers.find(h => h === variableName)) {
                        showInfo(
                            "В заголовке таблицы должны быть все системные имена переменных"
                        );
                        return;
                    }
                }

                fit();
                message.success("Конфигурация обновлена");
            },
        });
    };

    const handleLoad = () => {
        if (
            Object.keys(configData.variables.input).length === 0 ||
            Object.keys(configData.variables.output).length === 0
        ) {
            showInfo(
                "Количество входной и выходной переменной должно быть не менее 1"
            );
            return;
        }

        for (const variableType of ["input", "output"]) {
            for (const variableData of Object.values(
                configData.variables[variableType]
            )) {
                if (Object.keys(variableData.terms).length <= 1) {
                    showInfo(
                        "Количество термов в каждой переменной должно быть не менее 2"
                    );
                    return;
                }
            }
        }

        fileInputRef.current.click();
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(configData.key);
        message.success("Ключ успешно скопирован");
    };

    const handleDelete = async () => {
        removeFisId(configData.id);
        await deleteConfig(token, configData.id);
        message.success("Конфигурация удалена");
        navigate('/configures');
    };

    useEffect(() => {
        fetchOneConfig();
        setAnimationStage("hidden");
        localStorage.setItem("panelState", animationStage);
    }, []);

    return (
        <div className={styles.configure_page}>
            <button
                className={styles.button_prev}
                onClick={() => navigate("/configures")}
            >
                Назад
            </button>

            <Title>КОНФИГУРАЦИЯ</Title>

            <div className={styles.top_panel}>
                <NameContainer
                    configData={configData}
                    setConfigData={setConfigData}
                />

                <ButtonPanel
                    handleLoad={handleLoad}
                    handleCopy={handleCopy}
                    handleDelete={handleDelete}
                />

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={fileInputChange}
                    style={{ display: "none" }}
                />
            </div>

            <div className={styles.tabs_container}>
                <ConfigureTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
            </div>

            <div className={styles.content_container}>
                {activeTab === "variables" ? (
                    <VariableTable
                        configData={configData}
                        fisId={configData.id}
                    />
                ) : (
                    <RuleTable configData={configData} />
                )}
            </div>

            <InfoModal
                isOpen={infoModalOpen}
                text={infoText}
                onClose={() => setInfoModalOpen(false)}
            />
        </div>
    );
};

export default ConfigurePage;
