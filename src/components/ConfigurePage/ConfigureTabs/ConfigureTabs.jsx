import { useEffect } from "react";
import ConfigureTab from "../ConfigureTab/ConfigureTab";


const ConfigureTabs = ({ activeTab, setActiveTab }) => {  
    const handleClick = (tab) => {
        setActiveTab(tab);
    }
    
    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            border: "1px solid #2563EB",
            borderRadius: "10px",
            marginTop: "30px",
            width: 'fit-content'
        }}>
            <ConfigureTab
                primary={activeTab === "variables"}
                onClick={() => handleClick("variables")}
            >
                Переменные
            </ConfigureTab>
            <ConfigureTab
                primary={activeTab === "rules"}
                onClick={() => handleClick("rules")}
            >
                Правила
            </ConfigureTab>
        </div>
    )
}


export default ConfigureTabs;