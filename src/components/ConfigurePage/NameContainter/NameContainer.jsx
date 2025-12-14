import { useAuth } from "../../../contexts/AuthContext";
import { updateConfig } from "../../../api/fisService";
import Input from "../../common/Input";
import Label from "../../common/Label";


const NameContainer = ({ configData, setConfigData }) => {
    const { token } = useAuth()

    const handleBlur = async () => {
        await updateConfig(token, configData.id, {
            name: configData.name,
            second_name: configData.secondName
        })
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: "space-between",
            gap: '20px',
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                width: '275px',
                gap: "5px"
            }}>
                <Label fontSize="18px">Естественное название</Label>
                <Input
                    value={configData.secondName}
                    onChange={(e) => {setConfigData({ ...configData, secondName: e.target.value })}}
                    onBlur={handleBlur}
                />
            </div>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                width: '275px',
                gap: "5px"
            }}>
                <Label fontSize="18px">Системное название</Label>
                <Input
                    value={configData.name}
                    onChange={(e) => {setConfigData({ ...configData, name: e.target.value })}}
                    onBlur={handleBlur}
                    mode="identifier"
                />
            </div>
        </div>
    )
}


export default NameContainer;