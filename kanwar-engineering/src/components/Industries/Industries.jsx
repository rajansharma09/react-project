import { Factory, Flame, Sun, Building, Server, Building2, Zap, Droplets, FlaskConical, Pickaxe } from 'lucide-react';
import SectionHeading from '../SectionHeading/SectionHeading';
import { industries } from '../../data/industries';
import './Industries.css';

const iconMap = { Factory, Flame, Sun, Building, Server, Building2, Zap, Droplets, FlaskConical, Pickaxe };

export default function Industries() {
  return (
    <section className="section section--gray industries">
      <div className="container">
        <SectionHeading
          eyebrow="Sectors We Serve"
          title="Industries We Work With"
          subtitle="Our engineering expertise spans a wide range of industries across India's industrial and infrastructure landscape."
          align="center"
        />
        <div className="industries__grid">
          {industries.map((ind) => {
            const Icon = iconMap[ind.icon] || Zap;
            return (
              <div key={ind.id} className="industry-card reveal">
                <div className="industry-card__icon">
                  <Icon size={28} />
                </div>
                <h3 className="industry-card__title">{ind.title}</h3>
                <p className="industry-card__desc">{ind.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
