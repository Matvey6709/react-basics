import styles from './Styles.module.scss';

interface TaskCardProps {
  title: string;
  subtitle: string;
  comment?: string;
}

export function TaskCard(p: TaskCardProps) {
  return (
    <div className={styles.card}>
      <h3>{p.title}</h3>
      <p>{p.subtitle}</p>
      {p.comment && <p>{p.comment}</p>}
    </div>
  );
}
