import styles from './Styles.module.scss';

interface StudentProfileProps {
  name: string;
  surname: string;
  age: number;
  email?: string;
  status: string;
  avatar: string;
}

export function StudentProfile(p: StudentProfileProps) {
  return (
    <div className={styles.card}>
      <img className={styles.img} src={p.avatar} alt={p.name} />
      <h3>
        {p.name} {p.surname}
      </h3>
      <p>Возраст: {p.age}</p>
      {p.email && <p>Почта: {p.email}</p>}
      <p>Статус: {p.status}</p>
    </div>
  );
}
