import { Link } from "react-router-dom";
import styles from "./Home.module.scss";

const stats = [
  { value: "120K+", label: "довольных клиентов" },
  { value: "24/7", label: "поддержка и сервис" },
  { value: "8 лет", label: "опыта в индустрии" },
];

const features = [
  {
    icon: "✨",
    title: "Внимание к деталям",
    description: "Создаём персональные решения с заботой о каждом нюансе.",
  },
  {
    icon: "⚡",
    title: "Быстрый запуск",
    description:
      "Подготовим всё необходимое за считанные дни без потери качества.",
  },
  {
    icon: "🛡️",
    title: "Прозрачный процесс",
    description:
      "Вы всегда видите прогресс, стоимость и результаты нашей работы.",
  },
  {
    icon: "🤝",
    title: "Долгосрочная поддержка",
    description:
      "Помогаем, обучаем команду и остаёмся на связи столько, сколько нужно.",
  },
];

export const Home = () => {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.tag}>Смелые проекты</span>
          <h1 className={styles.title}>
            Запускаем бренды, которые невозможно забыть
          </h1>
          <p className={styles.subtitle}>
            Команда дизайнеров и разработчиков, которая превращает идеи в
            цифровые продукты: от стратегии и визуала до стабильной
            инфраструктуры и поддержки.
          </p>
          <div className={styles.actions}>
            <Link to="/shop" className={styles.primaryButton}>
              Открыть каталог
            </Link>
            <Link to="/about" className={styles.secondaryLink}>
              Узнать о нас →
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}></div>
      </header>

      <section className={styles.stats}>
        {stats.map((item) => (
          <article key={item.label} className={styles.statCard}>
            <div className={styles.statValue}>{item.value}</div>
            <div className={styles.statLabel}>{item.label}</div>
          </article>
        ))}
      </section>

      <section className={styles.features} aria-labelledby="features-title">
        <div className={styles.sectionHeading}>
          <h2 id="features-title">Что получаете с нами</h2>
          <p>
            Берём полную ответственность за результат, чтобы вы могли
            сосредоточиться на продукте и клиентах.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feature.icon}</div>
              <div className={styles.featureTitle}>{feature.title}</div>
              <p className={styles.featureDescription}>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h3>Готовы обсудить идею?</h3>
        <p>
          Расскажите, что хотите построить, и мы предложим первые шаги в течение
          24 часов.
        </p>
        <Link to="/about" className={styles.primaryButton}>
          Назначить встречу
        </Link>
      </section>

      <footer className={styles.footerNav}>
        <span>© {new Date().getFullYear()} Digital Atelier</span>
        <div>
          <Link to="/about">Команда</Link>
          {" · "}
          <Link to="/shop">Проекты</Link>
        </div>
      </footer>
    </div>
  );
};

export default Home;
