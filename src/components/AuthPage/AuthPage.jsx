import { useEffect } from "react"

import { useAnimation } from "../../contexts/AnimationContext"
import AuthForm from "./AuthForm"
import styles from './AuthPage.module.css'


const AuthPage = () => {
    const { animationStage, setAnimationStage } = useAnimation();

    useEffect(() => {
        document.title = "Авторизация";

        setAnimationStage('fulscreen');
        localStorage.setItem('panelState', animationStage)
    }, [])

    return (
        <div className={styles.auth_page}>
            <AuthForm animationStage={animationStage} setAnimationStage={setAnimationStage} />
        </div>
    );
}


export default AuthPage