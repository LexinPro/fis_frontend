import { useLocation, useNavigate } from "react-router-dom";
import Card from "../../common/Card";


const VariableCard = ({ id, name, secondName, universe, terms }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleClick = () => {
        navigate(`${location.pathname}/variable/${name}`, {
            state: {
                configId: id
            }
        })
    }

    return (
        <Card width="100%" height="125px" cursor="pointer" onClick={handleClick}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: "center",
                alignItems: "center",
                width: '100%',
                gap: "3px"
            }}>
                <div style={{
                    fontSize: "18px"
                }}>
                    {secondName}
                </div>
                <div style={{
                    fontSize: "13px",
                    color: "#2563EB"
                }}>
                    {name}
                </div>
            </div>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: "center",
                width: '100%',
                gap: "3px",
                fontSize: "14px"
            }}>
                <div>
                    универсум: {universe.length ? `[${universe[0]}; ${universe[1]}]` : "-"}
                </div>
                <div>
                    термы: {Object.keys(terms).length}
                </div>
            </div>
        </Card>
    )
}


export default VariableCard;