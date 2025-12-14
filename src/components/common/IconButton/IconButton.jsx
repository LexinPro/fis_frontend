import styles from './IconButton.module.css';


const IconButton = ({ children, icon, onClick, ...props }) => {
    return (
        <button className={styles.icon_button} onClick={onClick} style={{
            justifyContent: props?.justifyContent,
            borderRadius: props?.borderRadius,
            padding: props?.padding,
            margin: props?.margin,
            height: props?.height,
            width: props?.width,
            fontSize: props?.fontSize,
        }}>
            <span style={{ margin: props?.iconMargin }}>{icon}</span>{children}
        </button>
    )
}


export default IconButton;