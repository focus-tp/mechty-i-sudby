import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Reveal } from './Reveal';
import { asset } from '../utils';

type Post = {
  id: string;
  title: string;
  content: string;
  fullContent?: string[];
  image: string;
  imagePosition?: string;
  modalImageFit?: 'cover' | 'contain';
  modalImagePosition?: string;
  modalImageScale?: number;
  date: string;
  publishedAt: string;
};

const allPosts: Post[] = [
  {
    id: 'second-family-group-2026-11-25',
    title: 'Вторая семейная группа: как поддержать подростка в период взросления',
    content: '25 ноября прошла вторая встреча семейных групп. В первой группе родители изучали первый модуль КППТ, а дети учились говорить о своих желаниях. Во второй говорили о подростковой сепарации и о том, как сохранять тёплую связь с ребёнком, давая ему больше самостоятельности.',
    fullContent: [
      '25 ноября прошла вторая встреча семейных групп. В первой группе родители прошли первый модуль программы «Компетентная помощь при травме» (КППТ), а дети учились использовать свой голос — говорить о том, чего они хотят и что им нужно.',
      'Во второй группе говорили о подростковой сепарации — постепенном обретении самостоятельности. Для детей, переживших утрату и разлуку с близкими, этот необходимый этап может сопровождаться страхом повторного отвержения и трудностями с доверием.',
      'Мы искали ответ на важный вопрос: как в это непростое время оставаться для ребёнка значимым взрослым и не терять эмоциональную связь? Наш ориентир — сохранять отношения, даже когда взгляды расходятся и подростку требуется больше свободы.',
      'Что помогает родителям:\n• Оставаться «безопасной базой»: «Ты взрослеешь, мы можем спорить, но я рядом и не откажусь от тебя».\n• Разделять поступок и личность ребёнка: обсуждать конкретное действие, не ставя под сомнение его место в семье.\n• Передавать ответственность постепенно — от небольших повседневных решений к более сложным, сохраняя заботу о безопасности.\n• С уважением говорить о прошлом и кровной семье ребёнка, помогая ему соединять разные части своей истории.\n• Стараться видеть за резкими словами чувства и потребность в поддержке, не отвечая отстранением.',
      'Мы также говорили о том, что может ранить подростка: давление с требованием немедленно стать самостоятельным, борьба за власть, угрозы разрыва отношений, молчание и холодность в ответ на конфликт.',
      'Подростку важно знать: взросление меняет границы и правила, но близость и принадлежность семье остаются. Именно эту опору мы учимся создавать вместе.',
    ],
    image: '/letopis/family-group-2026-11-25.jpg',
    imagePosition: 'center 64%',
    modalImagePosition: 'center 60%',
    date: '25 Ноя 2026',
    publishedAt: '2026-11-25',
  },
  {
    id: 'support-groups-vysotsky-2026',
    title: 'Группы поддержки для приёмных родителей в БЦ «Высоцкий»',
    content: 'В Екатеринбурге в БЦ «Высоцкий» по субботам 1 раз в месяц проходят группы поддержки для приёмных родителей. Тренеры проводят занятия для мам и пап по материалам программы «Компетентная помощь при травме», а команда волонтёров в это время занимается с детьми.',
    fullContent: [
      'В Екатеринбурге в БЦ «Высоцкий» по субботам 1 раз в месяц проходят регулярные группы поддержки для приёмных родителей.',
      '✔️ Тренеры проводят практические занятия для пап и мам, а группа заботливых волонтёров в это время организует развивающие занятия и игры с детьми.',
      '❤️ Ко всем встречам тренеры и волонтёры относятся с глубокой ответственностью — готовятся заранее по материалам «Компетентная помощь при травме» (КППТ).',
      '🧡 Целью занятий является поддержка и обучение родителей, которые заботятся о детях с неблагоприятным детским опытом, переживших потерю биологической мамы или другого близкого человека, жестокое обращение, пренебрежение и другие глубокие потрясения.',
      'По завершении обучения участники:\n• Поймут принципы благополучия детей;\n• Узнают о влиянии травмы на развитие детей и их взрослую жизнь;\n• Обретут основные навыки качественного ухода за травмированными детьми;\n• Смогут распознать, как детский травматический стресс усугубляется постоянными стрессовыми факторами в жизни ребёнка;\n• Научатся распознавать детские реакции и их истинные источники;\n• Узнают о сильных защитных факторах, которые способствуют позитивной адаптации травмированных детей;\n• Обретут новые стратегии, методы и навыки, чтобы бережно реагировать на вызывающее поведение детей с травматической историей;\n• И что немаловажно — научатся осознанной заботе о себе и профилактике эмоционального выгорания.',
      '🙂 На каждой группе мы максимально стараемся создать атмосферу безусловного принятия, доверия, безопасности и взаимной поддержки.',
    ],
    image: '/vysotsky-support-group.webp',
    imagePosition: 'center 18%',
    modalImageFit: 'cover',
    modalImagePosition: 'center 22%',
    modalImageScale: 1,
    date: 'По субботам · Раз в месяц',
    publishedAt: '2026-10-01',
  },
  {
    id: 'svyaz-way-home',
    title: 'Прошла очередная ежегодная площадка «Связь»',
    content: 'С 9 по 11 июля 2026 года прошла очередная ежегодная площадка «Связь» для приёмных семей. Это были три дня живого общения, поддержки, совместных занятий для детей и родителей, отдыха и бережной работы с семейными историями. Такие встречи помогают семьям почувствовать, что они не одни, найти новые силы и сохранить тёплую связь друг с другом.',
    image: '/площадка связь.webp',
    imagePosition: 'center 24%',
    date: '9-11 Июл 2026',
    publishedAt: '2026-07-09',
  },
  {
    id: 'kpt-training-2026',
    title: 'Состоялся трёхдневный тренинг КППТ',
    content: '24, 25 и 26 апреля 2026 года в Екатеринбурге состоялся очный тренинг «Компетентная помощь при травматизации» для приёмных родителей, социальных работников и специалистов. В программе были 9 модулей, 24 академических часа, практика и разбор ситуаций о том, как понимать ребёнка с травматическим опытом, сохранять контакт и заботиться о себе.',
    image: '/Тренинг RGGN.webp',
    date: '24-26 Апр 2026',
    publishedAt: '2026-04-24',
  },
  {
    id: 'christmas-banquet-2025',
    title: 'Ежегодный Рождественский банкет для приёмных родителей',
    content: 'Служение «Мечты и судьбы» в 12-й раз провело торжественный рождественский банкет для приёмных родителей, опекунов и всех, кто заботится об уязвимых детях. Это благотворительное событие подарило семьям атмосферу праздника, живую музыку, психологическую разгрузку и тёплое общение.',
    image: '/hero/christmas-banquet.webp',
    date: '07 Янв 2025',
    publishedAt: '2025-01-07',
  },
];

export function LetopisSection() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [spreadKey, setSpreadKey] = useState(0);
  const [turnDirection, setTurnDirection] = useState<'next' | 'previous'>('next');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [readerKey, setReaderKey] = useState(0);
  const [readerDirection, setReaderDirection] = useState<'next' | 'previous'>('next');
  const [pagesPerSpread, setPagesPerSpread] = useState(() => (
    window.matchMedia('(max-width: 767px)').matches ? 1 : 2
  ));

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const updatePagesPerSpread = () => {
      setPagesPerSpread(media.matches ? 1 : 2);
      setSpreadIndex(0);
      setSpreadKey((key) => key + 1);
    };
    media.addEventListener('change', updatePagesPerSpread);
    return () => media.removeEventListener('change', updatePagesPerSpread);
  }, []);

  const posts = useMemo(
    () => [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [],
  );
  const contentSpreads = useMemo(
    () => Array.from(
      { length: Math.ceil(posts.length / pagesPerSpread) },
      (_, index) => posts.slice(index * pagesPerSpread, index * pagesPerSpread + pagesPerSpread),
    ),
    [pagesPerSpread, posts],
  );
  const hasStandaloneContents = posts.length % pagesPerSpread === 0;
  const totalSpreads = contentSpreads.length + (hasStandaloneContents ? 1 : 0);
  const currentSpread = contentSpreads[spreadIndex] ?? [];
  const showContents = spreadIndex === totalSpreads - 1
    && (currentSpread.length < pagesPerSpread || currentSpread.length === 0);
  const selectedPost = selectedIndex === null ? null : posts[selectedIndex];

  const turnSpread = (nextIndex: number, direction: 'next' | 'previous') => {
    if (nextIndex < 0 || nextIndex >= totalSpreads || nextIndex === spreadIndex) return;
    setTurnDirection(direction);
    setSpreadIndex(nextIndex);
    setSpreadKey((key) => key + 1);
  };

  const openPost = (postId: string) => {
    const index = posts.findIndex((post) => post.id === postId);
    if (index < 0) return;
    setSelectedIndex(index);
    setReaderDirection('next');
    setReaderKey((key) => key + 1);
  };

  const closeReader = () => setSelectedIndex(null);
  const turnReader = (nextIndex: number, direction: 'next' | 'previous') => {
    setReaderDirection(direction);
    setSelectedIndex(nextIndex);
    setReaderKey((key) => key + 1);
  };
  const showPrevious = () => {
    if (selectedIndex === null) return;
    turnReader(selectedIndex === 0 ? posts.length - 1 : selectedIndex - 1, 'previous');
  };
  const showNext = () => {
    if (selectedIndex === null) return;
    turnReader(selectedIndex === posts.length - 1 ? 0 : selectedIndex + 1, 'next');
  };

  useEffect(() => {
    if (!selectedPost) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeReader();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('chronicle-scroll-lock', { detail: true }));
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent('chronicle-scroll-lock', { detail: false }));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPost, selectedIndex]);

  return (
    <section id="letopis" className="letopis-section">
      <Reveal type="up" delay={0.1}>
        <div className="letopis-heading">
          <div className="section-label">Новости НКО</div>
          <h2><em>Летопись</em> организации</h2>
          <p>Новости, встречи и важные события организации — от самых свежих страниц к архивным.</p>
        </div>
      </Reveal>

      <div className="letopis-reading-room">
        <div className="letopis-bookmarks" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="letopis-toolbar" aria-label="Навигация по летописи">
          <span className="letopis-toolbar__issue"><i aria-hidden="true" /> Летопись НКО</span>
          <span className="letopis-toolbar__volume">
            Разворот {spreadIndex + 1} из {totalSpreads}
          </span>
        </div>

        <div className="letopis-book-stage">
          <div className="letopis-book-cover">
            <div className="letopis-page-block">
              <div className="letopis-book-paper">
                <div className="letopis-book-spine" aria-hidden="true">
                  <i /><i /><i />
                </div>

                <div key={spreadKey} className="letopis-streams letopis-spread" data-turn={turnDirection}>
                  {currentSpread.map((post, pageIndex) => {
                    const absoluteIndex = spreadIndex * pagesPerSpread + pageIndex;
                    return (
                      <article key={post.id} className="letopis-stream-card letopis-page">
                        <button
                          type="button"
                          className="letopis-stream-card__media"
                          onClick={() => openPost(post.id)}
                          aria-label={`Открыть запись: ${post.title}`}
                        >
                          <img
                            src={asset(post.image)}
                            alt={post.title}
                            loading="eager"
                            decoding="async"
                            style={{ objectPosition: post.imagePosition }}
                          />
                        </button>

                        <div className="letopis-stream-card__body">
                          <div className="letopis-page__folio">
                            <span>Летопись · {String(absoluteIndex + 1).padStart(2, '0')}</span>
                            <time>{post.date}</time>
                          </div>

                          <div className="letopis-stream-card__latest">
                            <h3>{post.title}</h3>
                            <p>{post.content}</p>
                          </div>

                          <div className={`letopis-stream-card__actions ${pageIndex === 0 ? 'letopis-stream-card__actions--left-turn' : ''}`}>
                            <button type="button" onClick={() => openPost(post.id)}>
                              Читать запись <BookOpen size={17} aria-hidden="true" />
                            </button>
                            <div className="letopis-page__turns">
                              {pageIndex === 0 && spreadIndex > 0 && (
                                <button
                                  type="button"
                                  className="letopis-inline-turn"
                                  onClick={() => turnSpread(spreadIndex - 1, 'previous')}
                                  aria-label="Предыдущий разворот"
                                >
                                  <ChevronLeft size={21} aria-hidden="true" />
                                </button>
                              )}
                              <span className="letopis-page__number" aria-hidden="true">{absoluteIndex + 1}</span>
                              {pageIndex === currentSpread.length - 1 && spreadIndex < totalSpreads - 1 && (
                                <button
                                  type="button"
                                  className="letopis-inline-turn"
                                  onClick={() => turnSpread(spreadIndex + 1, 'next')}
                                  aria-label="Следующий разворот"
                                >
                                  <ChevronRight size={21} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                  {showContents && (
                    <aside className={`letopis-toc-page ${pagesPerSpread === 2 ? 'letopis-toc-page--right-side' : 'letopis-toc-page--full'}`}>
                      <div className="letopis-toc-page__heading">
                        <CalendarDays size={24} strokeWidth={1.3} aria-hidden="true" />
                        <div>
                          <span>Последние страницы</span>
                          <h3>Оглавление</h3>
                        </div>
                      </div>

                      <ol>
                        {posts.map((post, index) => (
                          <li key={post.id}>
                            <button type="button" onClick={() => openPost(post.id)}>
                              <span>{String(index + 1).padStart(2, '0')}</span>
                              <span>{post.title}<small>{post.date}</small></span>
                            </button>
                          </li>
                        ))}
                      </ol>

                      <button
                        type="button"
                        className="letopis-toc-page__return"
                        onClick={() => turnSpread(0, 'previous')}
                      >
                        <ChevronLeft size={17} aria-hidden="true" />
                        Вернуться к первой странице
                      </button>
                    </aside>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="letopis-pagination" aria-label="Страницы летописи">
          {Array.from({ length: totalSpreads }, (_, index) => (
            <button
              key={index}
              type="button"
              className={index === spreadIndex ? 'is-active' : ''}
              onClick={() => turnSpread(index, index > spreadIndex ? 'next' : 'previous')}
              aria-label={`Открыть разворот ${index + 1}`}
              aria-current={index === spreadIndex ? 'page' : undefined}
            />
          ))}
        </div>
      </div>

      {selectedPost && selectedIndex !== null && (
        <div
          className="letopis-modal-overlay"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-labelledby="letopis-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeReader();
          }}
        >
          <article className="letopis-modal letopis-reader">
            <header className="letopis-modal-header">
              <div className="letopis-modal-header__meta">
                <span className="letopis-modal-kicker">Запись летописи</span>
                <span className="letopis-modal-header__sep">·</span>
                <time>{selectedPost.date}</time>
              </div>
              <button type="button" className="letopis-modal-close" onClick={closeReader} aria-label="Закрыть летопись">
                <X size={18} aria-hidden="true" />
                <span>Закрыть</span>
              </button>
            </header>

            <div key={readerKey} className="letopis-reader__scrollable" data-turn={readerDirection}>
              <div className="letopis-modal-intro">
              <div className="letopis-modal-media">
                <img
                  src={asset(selectedPost.image)}
                  alt={selectedPost.title}
                  style={{
                    objectFit: selectedPost.modalImageFit ?? 'cover',
                    objectPosition: selectedPost.modalImagePosition ?? selectedPost.imagePosition ?? 'center 18%',
                    transform: selectedPost.modalImageScale ? `scale(${selectedPost.modalImageScale})` : undefined,
                    transformOrigin: selectedPost.modalImagePosition ?? 'center 18%',
                  }}
                />
              </div>
              <div className="letopis-modal-heading">
                <h3 id="letopis-modal-title">{selectedPost.title}</h3>
                <div className="letopis-modal-divider" />
              </div>
              </div>

              <div className="letopis-modal-body">
                <div className="letopis-modal-text">
                  {selectedPost.fullContent ? (
                    selectedPost.fullContent.map((paragraph, pIdx) => (
                      <p key={pIdx} style={{ whiteSpace: 'pre-line', marginBottom: '0.85rem' }}>
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p>{selectedPost.content}</p>
                  )}
                </div>
              </div>
            </div>

            <footer className="letopis-reader__footer">
              <span className="letopis-reader__counter">
                {String(selectedIndex + 1).padStart(2, '0')} / {String(posts.length).padStart(2, '0')}
              </span>
              <div className="letopis-reader__controls">
                <button type="button" onClick={showPrevious} aria-label="Предыдущая запись">
                  <ChevronLeft size={18} aria-hidden="true" />
                  <span className="letopis-reader__btn-text">Предыдущая</span>
                </button>
                <div className="letopis-reader__dots" aria-label="Записи летописи">
                  {posts.map((post, index) => (
                    <button
                      key={post.id}
                      type="button"
                      className={index === selectedIndex ? 'is-active' : ''}
                      onClick={() => turnReader(index, index > selectedIndex ? 'next' : 'previous')}
                      aria-label={`Открыть запись ${index + 1}`}
                    />
                  ))}
                </div>
                <button type="button" onClick={showNext} aria-label="Следующая запись">
                  <span className="letopis-reader__btn-text">Следующая</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </footer>
          </article>
        </div>
      )}
    </section>
  );
}
