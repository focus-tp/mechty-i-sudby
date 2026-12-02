import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { asset } from '../utils';

interface Story {
  quote: string;
  author: string;
  role: string;
  years: string;
  color: string;
  initial: string;
  href?: string;
  signature?: string;
}

const stories: Story[] = [
  {
    quote: '«Каждый ребёнок ищет того, кто ищет его». Нам не близко словосочетание «приемные дети», мы предпочитаем говорить о своих детях «рождённые сердцем».',
    author: 'Семья Ольги и Николая',
    role: 'История семьи',
    years: 'Рождённые сердцем',
    color: '#c9547a',
    initial: 'О',
    href: '/stories/rozhdennye-serdtsem',
    signature: 'Ольга',
  },
  {
    quote: '«Любовь не может прекратиться. И мы решили ей делиться». Так в семье появлялись новые дети, а вместе с ними — новые главы большой семейной истории.',
    author: 'Семья Евгении и Михаила',
    role: 'История семьи',
    years: 'Любовь, которой хватает на всех',
    color: '#c9547a',
    initial: 'Е',
    href: '/stories/semya-evgenii',
    signature: 'Евгения',
  },
  {
    quote: 'Когда мы впервые пришли на площадку «Связь», наш сын не разговаривал с нами уже три месяца. После первого занятия он сам взял меня за руку. Это было чудо.',
    author: 'Марина',
    role: 'Приёмная мама',
    years: '4 года в семье',
    color: '#c9547a',
    initial: 'М',
  },
  {
    quote: 'Тренинг КППТ дал мне то, чего не давала ни одна книга — я наконец поняла, почему мой ребёнок так себя ведёт. Это не капризы. Это травма. И с этим можно работать.',
    author: 'Светлана',
    role: 'Опекун',
    years: 'Ребёнок в семье 2 года',
    color: '#6b3fa0',
    initial: 'С',
  },
  {
    quote: 'Евгения и команда — это люди с горящими сердцами. Они не просто обучают методикам, они сами живут тем, о чём говорят. Рядом с такими людьми хочется становиться лучше.',
    author: 'Андрей и Наталья',
    role: 'Приёмные родители',
    years: '7 лет поддержки от «Мечты и судьбы»',
    color: '#d89f5b',
    initial: 'А',
  },
  {
    quote: 'Я социальный педагог. После тренинга моя работа с детьми изменилась кардинально. Я стала видеть боль за поведением. Результаты у детей — очевидны.',
    author: 'Ирина',
    role: 'Социальный педагог',
    years: 'Специалист органов опеки',
    color: '#5b9b42',
    initial: 'И',
  },
];

export function StoriesSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? stories.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === stories.length - 1 ? 0 : c + 1));

  const story = stories[current];

  return (
    <section className="stories-section" id="stories" aria-label="Истории семей">
      {/* Декоративный фон */}
      <div className="stories-bg" aria-hidden="true" />

      <div className="stories-heading">
        <Reveal>
          <div className="section-label">Истории поддержки</div>
        </Reveal>
        <Reveal>
          <h2 className="section-title">
            Письма <em>от семей</em>
          </h2>
          <p className="stories-intro">О том, как поддержка постепенно становится доверием, близостью и новой семейной историей.</p>
        </Reveal>
      </div>

        <div className="stories-card stories-letter">
          <figure className="stories-keepsake stories-keepsake--illustration">
            <img src={asset('/letters-illustration.webp')} alt="Бумажный конверт с письмами, сердцем и бабочкой" loading="lazy" />
            <figcaption>история, которую хочется сохранить</figcaption>
          </figure>

          <div className="stories-letter__content">
            <div className="stories-page-number" aria-hidden="true">
              письмо {String(current + 1).padStart(2, '0')}
            </div>
            <div className="stories-monogram" aria-hidden="true">{story.initial}</div>
            {/* Большая кавычка */}
            <div className="stories-quote-icon">
              <Quote size={30} strokeWidth={1.2} />
            </div>

            {/* Текст цитаты */}
            <blockquote className="stories-quote" key={current}>
              {story.quote}
            </blockquote>

            {/* Автор */}
            <div className="stories-author">
              <div className="stories-author-info">
                <strong>{story.author}</strong>
                <span>{story.role}</span>
                <small>{story.years}</small>
              </div>
            </div>

            <div className="stories-signature" aria-hidden="true">
              с теплом, {story.signature ?? story.author}
            </div>

            {story.href && (
              <Link className="stories-read-link" to={story.href}>
                Читать историю целиком →
              </Link>
            )}

            {/* Навигация */}
            <div className="stories-nav">
              <button
                type="button"
                className="stories-page-turn stories-page-turn--previous"
                onClick={prev}
                aria-label="Предыдущая история"
              >
                <ChevronLeft size={20} />
                <span>Предыдущее письмо</span>
              </button>

              {/* Точки */}
              <div className="stories-dots">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`stories-dot ${i === current ? 'active' : ''}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`История ${i + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="stories-page-turn stories-page-turn--next"
                onClick={next}
                aria-label="Следующая история"
              >
                <span>Следующее письмо</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

      {/* CTA */}
      <Reveal delay={0.4}>
        <div className="stories-cta">
          <p>Хотите поделиться своей историей или узнать больше?</p>
          <a href="#contact" className="btn-primary">
            <span>Написать нам</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
