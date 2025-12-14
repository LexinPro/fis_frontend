import Button from "../../common/Button";


const ConfigureTab = ({ children, onClick, ...props }) => {
    return (
        <Button
            primary={props.primary}
            onClick={onClick}
            fontSize="16px"
            width="140px"
            height="40px"
            borderRadius="9px"
            border="none"
            notHover={true}
        >
            {children}
        </Button>
    );
}


export default ConfigureTab;