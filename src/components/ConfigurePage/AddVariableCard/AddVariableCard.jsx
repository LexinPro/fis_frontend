import { PlusOutlined } from "@ant-design/icons";
import styles from "./AddVariableCard.module.css";

const AddVariableCard = ({ onClick }) => {
    return (
        <div className={styles.card} onClick={onClick}>
            <div style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <div style={{
                    fontSize: "60px",
                    color: "#2563EB"
                }}>
                    <PlusOutlined />
                </div>
                <div style={{
                    fontSize: "14px",
                    color: "#2563EB"
                }}>
                    Добавить
                </div>
            </div>
        </div>
    )
}


export default AddVariableCard;