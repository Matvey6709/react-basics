import styles from './Styles.module.scss';

interface UserCardProps {
  name: string;
  age: number;
  email: string;
  isStudent: boolean;
}

export function UserCard(p: UserCardProps) {
  return (
    <div className={styles.card}>
      <h3>{p.name}</h3>
      <p>Возраст: {p.age}</p>
      <p>Почта: {p.email}</p>
      <p>{p.isStudent ? 'Студент' : 'Не студент'}</p>
    </div>
  );
}
