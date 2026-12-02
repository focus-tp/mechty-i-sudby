import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { asset } from '../utils';
import poem from '../content/semya-evgenii.txt?raw';

const stanzas = poem.split(/\n\*\*\*\n/).map((stanza) => stanza.trim().split('\n'));

export function FamilyPoemPage() {
  useDocumentTitle('История семьи — Любовь, которой хватает на всех');

  return (
    <main className="family-story-page family-poem-page">
      <section className="family-story-hero">
        <div className="family-story-shell">
          <div className="family-story-topline">
            <Link className="family-story-back" to="/#stories"><ArrowLeft size={18} aria-hidden="true" /> Все истории</Link>
            <span className="family-story-bookmark-note">История семьи</span>
          </div>
          <Reveal>
            <span className="family-story-kicker">Письмо от семьи</span>
            <h1>Любовь, которой <em>хватает на всех</em></h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="family-poem-lead">
              <blockquote className="family-story-pullquote">«Любовь не может прекратиться. И мы решили ей делиться».</blockquote>
              <figure><img src={asset('/stories/family-evgenia.jpg')} alt="Семейный портрет родителей и детей" /></figure>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="family-story-body">
        <article className="family-poem-text" aria-label="Полный текст истории семьи">
          <h2>История нашей семьи</h2>
          {stanzas.map((stanza, index) => (
            <p className="family-poem-stanza" key={index}>
              {stanza.map((line, lineIndex) => <span key={lineIndex}>{line}</span>)}
            </p>
          ))}
          <p className="family-poem-signature">Евгения · 13 марта 2021</p>
        </article>
        <div className="family-story-ending">
          <span className="family-story-ending__rule" aria-hidden="true" />
          <Link to="/#stories"><ArrowLeft size={17} aria-hidden="true" /> Ко всем историям</Link>
        </div>
      </section>
    </main>
  );
}
