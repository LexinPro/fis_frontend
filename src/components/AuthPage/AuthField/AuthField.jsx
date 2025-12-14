import Input from '../../common/Input';
import Label from '../../common/Label';
import styles from './AuthField.module.css';


const AuthField = ({
    value,
    onChange,
    type,
    placeholder
}) => {
    return (
        <div className={styles.auth_field}>
            <Label>{placeholder}</Label>
            <Input
                value={value}
                onChange={onChange}
                type={type}
                // placeholder={placeholder}
            />
        </div>
    );
}


export default AuthField;