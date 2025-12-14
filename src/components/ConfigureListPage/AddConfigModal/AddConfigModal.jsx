import { useState } from 'react';
import { create } from '../../../api/fisService';
import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../common/Button";
import Input from "../../common/Input";
import Label from "../../common/Label";  
import Modal from "../../common/Modal";
import styles from "./AddConfigModal.module.css";


const AddConfigModal = ({ isOpen, onClose }) => {
    const [configData, setConfigData] = useState({ name: "", secondName: "" });
    const { token, update } = useAuth();

    const handleClick = async () => {
        if (!configData.name) {
            return
        }

        try {
            const data = (await create(token, configData.name, configData.secondName)).data;
            setConfigData({});
            update(data.fis_id)
            onClose();
        } catch (e) {
            console.log(e);
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Создание конфигурации"
        >
            <div className={styles.container}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Label>Системное имя</Label>
                    <Input
                        value={configData.name}
                        onChange={e => {setConfigData({ ...configData, name: e.target.value })}}
                        placeholder="Только английские буквы, цифры и нижние подчеркивания"
                        mode="identifier"
                    />
                </div>
            
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Label>Естественное имя</Label>
                    <Input
                        value={configData.secondName}
                        onChange={e => {setConfigData({ ...configData, secondName: e.target.value })}}
                        placeholder="Любые символы"
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <Button
                        height={'35px'}
                        width={'150px'}
                        borderRadius={'7px'}
                        fontSize={'16px'}
                        onClick={handleClick}
                    >
                        Создать
                    </Button>
                </div>
            </div>
        </Modal>
    )
}


export default AddConfigModal;