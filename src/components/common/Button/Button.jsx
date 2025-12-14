import { useEffect, useState } from 'react';
import styles from './Button.module.css';


const Button = ({
    children,
    onClick,
    primary = true,
    notHover = false,
    ...props
}) => {
    useEffect(() => {
        if (primary === undefined) primary = true;
    }, [primary])
    return (
        <button
          data-no-hover={notHover ? "1" : "0"}
          className={`${styles.button} ${primary ? styles.primary : styles.secondary} ${notHover ? styles.not_hover : ""}`}
          onClick={onClick} style={{
            height: props?.height,
            width: props?.width,
            border: props?.border,
            borderRadius: props?.borderRadius,
            justifyContent: props?.justifyContent,
            padding: props?.padding,
            fontSize: props?.fontSize,
            position: props?.position,
            left: props?.left,
            top: props?.top
        }}>
            {children}
        </button>
    )
}


export default Button