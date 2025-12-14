import styles from "./Input.module.css";

const ALLOWED_REGEX = {
    identifier: /^[a-zA-Z0-9_]*$/,
};

const Input = ({
    value,
    onChange,
    type = "text",
    placeholder = "",
    onBlur,
    mode = "default",
    ...props
}) => {

    const handleChange = (e) => {
        const newValue = e.target.value;

        if (mode === "identifier") {
            if (!ALLOWED_REGEX.identifier.test(newValue)) {
                return; // блокируем ввод
            }
        }

        onChange(e);
    };

    return (
        <input
            className={styles.input}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={handleChange}
            onBlur={onBlur}
            style={{
                fontSize: props.fontSize,
                height: props.height,
                borderRadius: props.borderRadius,
            }}
        />
    );
};

export default Input;
