import { CookiePreferencesButton } from './CookieBanner';
import { useUI } from '../context/UIContext';
import { Link } from 'react-router-dom';
import { asset } from '../utils';
import { ArrowUpRight, Mail, Phone, Send } from 'lucide-react';
import { useCompactLayout } from '../hooks/useCompactLayout';
import { MobileDisclosure } from './MobileDisclosure';

export function Footer() {
  const compact = useCompactLayout();
  if (compact) return (
    <footer className="compact-footer">
      <Link to="/" aria-label="Мечты и судьбы — на главную"><img src={asset('/logo.png')} alt="Мечты и судьбы" width="160" /></Link>
      <div className="compact-footer__contacts"><a href="tel:+79538206888">+7 953 820-68-88</a><a href="https://t.me/+fj_LwVohMl1jMDhi" target="_blank" rel="noreferrer">Telegram ↗</a><a href="https://max.ru/id6686173647_biz" target="_blank" rel="noreferrer">MAX ↗</a></div>
      <MobileDisclosure title="Документы и реквизиты">
        <div className="compact-footer__documents">
          <Link to="/legal">Реквизиты организации</Link><Link to="/reports">Отчёты</Link>
          <Link to="/offer">Публичная оферта</Link><Link to="/privacy">Политика обработки ПДн</Link>
          <Link to="/terms">Пользовательское соглашение</Link><Link to="/consent">Согласие на обработку данных</Link>
          <Link to="/mailing-consent">Согласие на рассылку</Link>
        </div>
      </MobileDisclosure>
      <CookiePreferencesButton />
      <p>© 2026 АНО «Мечты и судьбы»</p>
    </footer>
  );
  return (
    <footer className="site-footer">
      <div className="footer-epilogue">
        <div>
          <span className="footer-epilogue__label">послесловие</span>
          <p>Добрые истории продолжаются,<br />когда рядом есть люди</p>
        </div>
        <Link className="footer-support" to="/#donate">
          <span>Поддержать семьи</span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="nav-logo" to="/">
            <img src={asset('/logo.png')} alt="Мечты и Судьбы" className="logo-img" />
          </Link>
          <p>Команда «Мечты и судьбы» поддерживает приёмные семьи с 2011 года. В 2026 году служение официально зарегистрировано как АНО — центр комплексной поддержки семьи, материнства, отцовства и детства.</p>
          <span className="footer-brand__note">команда рядом с семьями с 2011 года</span>
        </div>
        <div className="footer-col">
          <h5>Проекты</h5>
          <ul>
            <li><Link to="/svyaz">Площадка «Связь»</Link></li>
            <li><Link to="/training">Тренинг КППТ</Link></li>
            <li><Link to="/#projects">Группы поддержки</Link></li>
            <li><Link to="/domiki">Дома</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>О нас</h5>
          <ul>
            <li><Link to="/#about">Миссия</Link></li>
            <li><Link to="/#contact">Контакты</Link></li>
            <li><Link to="/#donate">Пожертвовать</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Связаться</h5>
          <div className="footer-contacts">
            <a href="mailto:mechty.sudby@mail.ru"><Mail size={17} /><span>mechty.sudby@mail.ru</span></a>
            <a href="tel:+79538206888"><Phone size={17} /><span>+7 953 820-68-88</span></a>
            <a href="https://t.me/+fj_LwVohMl1jMDhi" target="_blank" rel="noreferrer"><Send size={17} /><span>Telegram</span></a>
            <a href="https://max.ru/id6686173647_biz" target="_blank" rel="noreferrer"><ArrowUpRight size={17} /><span>MAX</span></a>
          </div>
        </div>
      </div>

      <section className="footer-colophon" aria-labelledby="footer-legal-title">
        <p className="footer-colophon__label" id="footer-legal-title">Официальные сведения</p>
        <div className="footer-colophon__grid">
          <strong>АВТОНОМНАЯ НЕКОММЕРЧЕСКАЯ ОРГАНИЗАЦИЯ ЦЕНТР КОМПЛЕКСНОЙ ПОДДЕРЖКИ СЕМЬИ, МАТЕРИНСТВА, ОТЦОВСТВА И ДЕТСТВА «МЕЧТЫ И СУДЬБЫ»</strong>
          <p><span>ОГРН 1269600021712</span><span>ИНН 6686173647</span></p>
          <address><span className="footer-colophon__item-label">Юридический адрес</span>620902, Свердловская область, г.о. Екатеринбург, г. Екатеринбург, Полевской тракт, д. 22/45Ж</address>
        </div>
      </section>

      <div className="footer-bottom">
        <CookiePreferencesButton />
      <p>© 2026 АНО «Мечты и судьбы»</p>
        <nav className="footer-legal-links" aria-label="Правовая информация">
          <Link to="/legal">Реквизиты</Link>
          <Link to="/reports">Отчёты</Link>
          <Link to="/offer">Публичная оферта</Link>
          <Link to="/privacy">Политика обработки ПДн</Link>
          <Link to="/terms">Пользовательское соглашение</Link>
          <Link to="/consent">Согласие на обработку данных</Link>
          <Link to="/mailing-consent">Согласие на рассылку</Link>
        </nav>
      </div>
    </footer>
  );
}

export function ModalsAndToasts() {
  const { toastMsg } = useUI();

  return (
    <>
      {toastMsg && (
        <div className="toast show" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
