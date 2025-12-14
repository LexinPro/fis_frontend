import { useAnimation } from '../../../contexts/AnimationContext';
import styles from './Panel.module.css';


const Panel = () => {
    const { animationStage } = useAnimation();

    return (
        <div className={`${styles.panel} ${animationStage === 'fulscreen' ? styles.panel_fulscreen : styles.panel_hidden}`}></div>
    );
}


export default Panel