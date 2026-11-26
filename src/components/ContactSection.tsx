import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUI } from '../context/UIContext';
import { Reveal } from './Reveal';
import { asset } from '../utils';
import { MobileDisclosure } from './MobileDisclosure';
import { NewsletterSignup } from './NewsletterSignup';

function FormContainer({ compact, children }: { compact: boolean; children: import('react').ReactNode }) {
  return compact ? <MobileDisclosure title="Написать письмо">{children}</MobileDisclosure> : <>{children}</>;
}

export function ContactSection({ compact = false }: { compact?: boolean }) {
  const { showToast } = useUI();
  const [form, setForm] = useState({ name: '', contact: '', topic: '', message: '', consent: false });

  const submitContact = () => {
    if (!form.name || !form.contact) {
      showToast('Заполните имя и контакт');
      return;
    }

    // Простая валидация: либо email (содержит @), либо телефон (только цифры и символы)
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact);
    const isPhone = /^[\d\s\-\+\(\)]+$/.test(form.contact);
    if (!isEmail && !isPhone) {
      showToast('Введите корректный email или телефон');
      return;
    }

    if (!form.consent) {
      showToast('Дайте согласие на обработку данных');
      return;
    }
    const subject = encodeURIComponent(form.topic || 'Обращение с сайта');
    const body = encodeURIComponent(
      `Здравствуйте!\n\n${form.message || 'Хочу задать вопрос.'}\n\nИмя: ${form.name}\nКонтакт для ответа: ${form.contact}\n\nОтправляя это письмо, я подтверждаю согласие на обработку указанных персональных данных для ответа на моё обращение. Версия согласия — 01.10.2026.`,
    );
    window.location.href = `mailto:mechty.sudby@mail.ru?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <Reveal>
          <div className="section-label">Связаться с нами</div>
        </Reveal>
        <Reveal>
          <h2 className="section-title">Мы <em>рядом</em></h2>
        </Reveal>
      </div>
      
      <div className="contact-grid">
        <Reveal type="left">
          <div className="contact-info">
            <p>Если у вас есть вопросы о тренингах, площадке «Связь», домах или вы хотите стать волонтёром — напишите нам удобным способом.</p>
            <div className="contact-quick-actions" aria-label="Быстрые способы связи">
              <a className="contact-quick-action" href="tel:+79538206888">Позвонить</a>
              <a className="contact-quick-action" href="https://t.me/+fj_LwVohMl1jMDhi" target="_blank" rel="noreferrer">Telegram</a>
              <a className="contact-quick-action" href="https://max.ru/id6686173647_biz" target="_blank" rel="noreferrer">MAX</a>
              <a className="contact-quick-action" href="mailto:mechty.sudby@mail.ru">Написать на почту</a>
            </div>
            <NewsletterSignup />
            <div className="contact-reassurance">
              <img src={asset('/team/zenya.jpeg')} alt="Евгения Ощепкова, руководитель АНО" loading="lazy" />
              <span><strong>На связи команда АНО</strong>Обычно отвечаем в течение 1–2 рабочих дней.</span>
            </div>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <img src={asset('/icons/location.png')} alt="" className="w-full h-full object-contain" />
                </div>
                <div className="contact-item-text">
                  <strong>Адрес</strong>
                  <span>620902, Свердловская обл., г. Екатеринбург, Полевской тракт, д. 22/45Ж</span>
                </div>
              </div>
            </div>
            <figure className="contact-closing-photo">
              <img src={asset('/contact-illustration.webp')} alt="Открытое письмо и символы тёплой связи" loading="lazy" />
              <figcaption>рядом с семьями с 2011 года</figcaption>
            </figure>
          </div>
        </Reveal>

        <Reveal type="right">
          <FormContainer compact={compact}>
          <form className="contact-form-card contact-form-letter" onSubmit={(event) => { event.preventDefault(); submitContact(); }}>
            <h3>Напишите нам</h3>
            <div className="form-field">
              <label htmlFor="contact-name">Ваше имя *</label>
              <input id="contact-name" type="text" autoComplete="name" enterKeyHint="next" required placeholder="Как вас зовут?" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
            </div>
            <div className="form-field">
              <label htmlFor="contact-channel">Как с вами связаться? *</label>
              <input id="contact-channel" type="text" autoComplete="off" enterKeyHint="next" required placeholder="Телефон или e-mail" value={form.contact} onChange={(e) => setForm({...form, contact: e.target.value})} />
            </div>
            <div className="form-field">
              <label htmlFor="contact-topic">Тема обращения</label>
              <select id="contact-topic" value={form.topic} onChange={(e) => setForm({...form, topic: e.target.value})}>
                <option value="">Выберите тему</option>
                <option>Тренинг КППТ</option>
                <option>Площадка «Связь»</option>
                <option>Дома для семей</option>
                <option>Группа поддержки</option>
                <option>Стать волонтёром</option>
                <option>Пожертвование</option>
                <option>Другое</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Сообщение</label>
              <textarea id="contact-message" rows={3} enterKeyHint="send" aria-describedby="contact-message-hint" placeholder="Ваш вопрос или пожелание..." value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}></textarea>
              <small id="contact-message-hint" className="form-field-hint">Не указывайте здесь паспортные, медицинские данные и сведения о ребёнке.</small>
            </div>
            <label className="consent-label consent-label--light" style={{ marginBottom: '.75rem', display: 'flex' }}>
              <input type="checkbox" checked={form.consent} onChange={(e) => setForm({...form, consent: e.target.checked})} />
              <span style={{ fontSize: '.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                <Link to="/consent" target="_blank" style={{ color: 'var(--purple)' }}>Даю согласие на обработку персональных данных</Link> в соответствии с <Link to="/privacy" target="_blank" style={{ color: 'var(--purple)' }}>Политикой обработки персональных данных</Link>.
              </span>
            </label>
            <button type="submit" className="form-submit" disabled={!form.consent}>Открыть письмо</button>
            <p style={{ marginTop: '.65rem', fontSize: '.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Откроется ваше почтовое приложение. Сообщение будет отправлено только после вашего подтверждения.
            </p>
          </form>
          </FormContainer>
        </Reveal>
      </div>
    </section>
  );
}
