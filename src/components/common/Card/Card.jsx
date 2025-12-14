import styles from './Card.module.css';


const Card = ({ children, onClick, ...props }) => {
    return (
        <div className={styles.card} onClick={onClick} style={{
            height: props?.height,
            width: props?.width,
            cursor: props?.cursor,
            backgroundColor: props?.backgroundColor
        }}>
            {children}
        </div>
    );
}


export default Card;