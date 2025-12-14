import IconButton from "../../common/IconButton";


const SidebarButton = ({ children, icon, onClick }) => {
    return (
        <IconButton
            onClick={onClick}
            icon={icon}
            width='100%'
            borderRadius={0}
            justifyContent="start"
            iconMargin="0 20px 0 0"
        >
            {children}
        </IconButton>
    );
}


export default SidebarButton;