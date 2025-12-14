import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { getOne } from "../../../api/fisService";
import ConfigCard from "../ConfigCard";
import styles from "./ConfigTable.module.css";

const ConfigTable = () => {
    const { token, fisIds } = useAuth();
    const [configs, setConfigs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchConfigs = async () => {
            if (!fisIds || fisIds.length === 0) {
                setConfigs([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const configsPromises = fisIds.map(async (fisId) => {
                    try {
                        const response = await getOne(token, fisId);
                        const data = response.data;
                        return {
                            id: data.id,
                            name: data.name,
                            secondName: data.second_name,
                            variables: data.variables,
                            rules: data.rules
                        };
                    } catch (err) {
                        console.error(`Error fetching config ${fisId}:`, err);
                        return null;
                    }
                });

                const results = await Promise.all(configsPromises);
                const validConfigs = results.filter(config => config !== null);
                setConfigs(validConfigs);
            } catch (err) {
                console.error("Error fetching configs:", err);
                setError("Не удалось загрузить конфигурации");
            } finally {
                setLoading(false);
            }
        };

        fetchConfigs();
    }, [token, fisIds]);

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Загрузка конфигураций...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.error}>
                <p>{error}</p>
                <button onClick={() => window.location.reload()}>Повторить</button>
            </div>
        );
    }

    if (configs.length === 0) {
        return (
            <div className={styles.empty}>
                <p>Нет доступных конфигураций</p>
            </div>
        );
    }

    return (
        <div className={styles.config_table}>
            {configs.map(config => (
                <ConfigCard 
                    key={config.id}
                    id={config.id}
                    name={config.name}
                    secondName={config.secondName}
                    variables={config.variables}
                    rules={config.rules}
                />
            ))}
        </div>
    );
};

export default ConfigTable;