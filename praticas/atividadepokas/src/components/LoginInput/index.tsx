import styles from './styles.module.css';

type LoginInputProps = {
  id: string;
  label: string;
} & React.ComponentProps<'input'>;

export function LoginInput({ id, label, ...rest }: LoginInputProps) {
  return (
    <div className={styles.fieldWrapper}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input className={styles.input} id={id} {...rest} />
    </div>
  );
}
