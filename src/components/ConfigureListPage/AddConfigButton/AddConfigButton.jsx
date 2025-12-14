import { PlusCircleOutlined } from '@ant-design/icons';
import IconButton from "../../common/IconButton";


const AddConfigButton = ({ onClick }) => {
    return (
        <IconButton
            icon={<PlusCircleOutlined />}
            onClick={onClick}
            margin="75px 0 0 0"
            width="170px"
            height="40px"
            fontSize="16px"
            iconMargin="0 20px 0 0"
        >
            Создать
        </IconButton>
    )
}


export default AddConfigButton