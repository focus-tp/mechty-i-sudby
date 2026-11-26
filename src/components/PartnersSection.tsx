import { asset } from '../utils';
import './partners.css';

export function PartnersSection() {
  return (
    <section className="partners-section" id="partners" aria-labelledby="partners-title">
      <div className="partners-section__inner">
        <div className="partners-section__heading">
          <div className="section-label">Вместе с нами</div>
          <h2 className="section-title" id="partners-title">Наши <em>партнёры</em></h2>
        </div>
        <figure className="partner-card">
          <div className="partner-card__logo">
            <img src={asset('/partners/profil.png')} alt="Логотип типографии «Профиль»" width="761" height="1083" loading="lazy" />
          </div>
          <figcaption>Типография «Профиль»</figcaption>
        </figure>
      </div>
    </section>
  );
}
