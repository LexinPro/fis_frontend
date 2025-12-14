import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { message } from 'antd';

import { login, register } from '../../../api/authService';
import { useAuth } from '../../../contexts/AuthContext';
import { useAnimation } from '../../../contexts/AnimationContext';
import AuthTabs from '../AuthTabs';
import AuthFields from '../AuthFields';
import Button from '../../common/Button';
import styles from './AuthForm.module.css';


const AuthForm = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const { animationStage, setAnimationStage } = useAnimation();

  const [formType, setFormType] = useState('login');
  const [formData, setFormData] = useState({ 
    username: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (formType === 'register' && !formData.username) {
      message.error('Введите имя');
      return;
    }

    if (!formData.email) {
      message.error('Введите email');
      return;
    }
    
    if (!formData.password) {
      message.error('Введите пароль');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formType === 'register' && !emailRegex.test(formData.email)) {
      message.error('Введите корректный email');
      return;
    }

    if (formType === 'register' && formData.password.length < 8) {
      message.error('Пароль должен быть не менее 8 символов');
      return;
    }

    setLoading(true);

    try {
      if (formType === 'login') {
        message.loading({ content: 'Вход в систему...', key: 'login' });
        const data = (await login(formData.email, formData.password)).data;
        authLogin(data.username, data.token, data.fis_ids);
        message.success({ content: 'Вход выполнен успешно!', key: 'login', duration: 3 });
        setFormData({ username: '', email: '', password: '' });
      } else {
        message.loading({ content: 'Регистрация...', key: 'register' });
        const data = (await register(formData.username, formData.email, formData.password)).data;
        authLogin(formData.username, data.token, []);
        message.success({ content: 'Регистрация завершена!', key: 'register', duration: 5 });
        setFormData({ username: '', email: '', password: '' });
      }
      setAnimationStage('hidden');
      setTimeout(() => { navigate('/configures', { replace: true }) }, 500)
    } catch (error) {
      setLoading(false);
      console.error('Auth error:', error);

      if (error.response?.status === 400) {
        message.error({ content: 'Пользователь с таким email уже существует', key: formType });
      } else if (error.response?.status === 401) {
        message.error({ content: 'Неверный email или пароль', key: formType })
      } else {
        message.error({ content: `Что-то пошло не так...`, key: formType });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${styles.auth_container} ${animationStage === 'fulscreen' ? styles.auth_container_show : styles.auth_container_hide}`}>
      <AuthTabs activeTab={formType} onChange={setFormType} />
      <AuthFields formType={formType} formData={formData} onChange={setFormData} />
      <Button 
        onClick={handleSubmit} 
        loading={loading}
        disabled={loading}
        height={"50px"}
      >
        {formType === 'login' ? 'Войти' : 'Зарегистрироваться'}
      </Button>
    </div>
  );
};

export default AuthForm;