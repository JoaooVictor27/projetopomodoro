import styles from './styles.module.css';

type DefaultButtonProps = {
  icon: React.ReactNode;
  color?: 'green' | 'red';
  children?: React.ReactNode;
} & React.ComponentProps<'button'>;

export function DefaultButton({
  icon,
  color = 'green',
  children,
  ...props
}: DefaultButtonProps) {
  return (
    <button className={`${styles.button} ${styles[color]}`} {...props}>
      {icon}
      {children}
    </button>
  );
}
