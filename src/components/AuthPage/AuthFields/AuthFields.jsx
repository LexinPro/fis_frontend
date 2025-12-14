import AuthField from "../AuthField/AuthField"
import styles from "./AuthFields.module.css";


const AuthFields = ({
    formType,
    formData,
    onChange
}) => {
    return (
        <div className={styles.auth_fields}>
            {formType === 'register' && <AuthField
                placeholder="Имя"
                type="text"
                value={formData.username}
                onChange={e => onChange({ ...formData, username: e.target.value })}
            />}
            <AuthField
                placeholder="Электронная почта"
                type="email"
                value={formData.email}
                onChange={e => onChange({ ...formData, email: e.target.value })}
            />
            <AuthField
                placeholder="Пароль"
                type="password"
                value={formData.password}
                onChange={e => onChange({ ...formData, password: e.target.value })}
            />
        </div>
    )
}


export default AuthFields;