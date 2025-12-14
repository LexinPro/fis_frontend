import React, { createContext, useState, useContext, useEffect } from 'react';


const AnimationContext = createContext();


export const useAnimation = () => {
    const context = useContext(AnimationContext);
    if (!context) {
        throw new Error('useAnimation must be used within AnimationProvider');
    }
    return context;
};

export const AnimationProvider = ({ children }) => {
    const [animationStage, setAnimationStage] = useState(() => {
        const saved = localStorage.getItem('animationStage');
        return saved || 'fulscreen';
    });

    useEffect(() => {
        localStorage.setItem('animationStage', animationStage);
    }, [animationStage]);

    const resetAnimation = () => {
        setAnimationStage('fulscreen');
    };

    return (
        <AnimationContext.Provider
            value={{
                animationStage,
                setAnimationStage,
                resetAnimation
            }}
        >
            {children}
        </AnimationContext.Provider>
    );
};