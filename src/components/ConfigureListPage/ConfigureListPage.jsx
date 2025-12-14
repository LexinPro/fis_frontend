import { useState, useEffect } from "react";
import { useAnimation } from "../../contexts/AnimationContext";
import ConfigTable from "./ConfigTable";
import AddConfigButton from "./AddConfigButton";
import AddConfigModal from "./AddConfigModal";
import Title from "../common/Title";
import styles from "./ConfigureListPage.module.css";


const ConfigureListPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { animationStage, setAnimationStage } = useAnimation()

    useEffect(() => {
        document.title = "Конфигурации"

        setAnimationStage('hidden');
        localStorage.setItem('panelState', animationStage)
    }, [])

    return (
        <div className={styles.configure_list_page}>
            <Title> КОНФИГУРАЦИИ </Title>
            <div style={{ display: 'flex', justifyContent: 'end', width: '100%' }}>
                <AddConfigButton onClick={() => setIsModalOpen(true)} />
            </div>
            <AddConfigModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <ConfigTable />
        </div>
    )
}


export default ConfigureListPage