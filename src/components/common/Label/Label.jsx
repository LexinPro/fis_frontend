import styles from './Label.module.css';


const Label = ({children, ...props}) => {
    return (
        <label className={styles.label} style={{
            padding: props.padding,
            fontSize: props.fontSize
        }}>
            {children}
        </label>
    )
}


export default Label;