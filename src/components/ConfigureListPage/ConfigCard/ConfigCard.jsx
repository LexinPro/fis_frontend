import { useNavigate } from "react-router-dom";
import Card from "../../common/Card";
import styles from "./ConfigCard.module.css";


const ConfigCard = ({ id, name, secondName, variables, rules }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/configures/${name}`, {
            state: {
                configId: id
            }
        })
    }

    return (
        <Card width="100%" height="175px" cursor="pointer" onClick={handleClick}>
            <div className={styles.config_card_names}>
                <div className={styles.config_card_second_name}>
                    {secondName}
                </div>
                <div className={styles.config_card_system_name}>
                    {name}
                </div>
            </div>
            <div className={styles.config_card_options}>
                <div className={styles.config_card_vars}>
                    переменные: <span style={{ }}>{`[ ${Object.keys(variables?.input || {}).length} | ${Object.keys(variables?.output || {}).length} ]`}</span>
                </div>
                <div className={styles.config_card_rules}>
                    правила: <span style={{ }}>{rules?.length || 0}</span>
                </div>
            </div>
        </Card>
    )
}


export default ConfigCard;