import '../Styles/index.scss';
import styles from './Styles.module.scss';
import { Greeting } from '../Components/Widgets/Greeting';
import { UserCard } from '../Components/Widgets/UserCard';
import { TaskCard } from '../Components/Widgets/TaskCard';
import { StudentProfile } from '../Components/Widgets/StudentProfile';

export function App() {
  return (
    <main className={styles.app}>
      <Greeting />

      <h2>Пользователи</h2>
      <UserCard name="Matvey" age={18} email="matvey@yandex.com" isStudent={true} />
      <UserCard name="test" age={25} email="test@yandex.com" isStudent={false} />

      <h2>Задачи</h2>
      <TaskCard title="test1234" subtitle="test1234" comment="test1234" />
      <TaskCard title="test1`23" subtitle="test1234" />

      <h2>Студенты</h2>
      <StudentProfile
        name="Matvey"
        surname="Kolpakov"
        age={18}
        email="matvey@yandex.com"
        status="Учу React"
        avatar="/matvey.svg"
      />
      <StudentProfile name="Ivan" surname="test" age={20} status="test" avatar="/ivan.svg" />
    </main>
  );
}
