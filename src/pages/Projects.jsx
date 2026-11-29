import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumb, ButtonLink, Photo } from '../components/UI.jsx';
import { productById } from '../data/catalog.js';
import { bespokeSteps, projectCategories, projects } from '../data/projects.js';
import '../projects.css';

export function Projects() {
  const [category, setCategory] = useState('');
  const visible = category ? projects.filter((project) => project.category === category) : projects;

  return (
    <div className="projects-page">
      <div className="container page">
        <Breadcrumb items={[{ label: 'Progetti' }]} />
        <header className="projects-masthead">
          <div>
            <p className="eyebrow">PROGETTI SU MISURA</p>
            <h1>Il vetro giusto<br />per uno spazio preciso.</h1>
          </div>
          <p>
            Hotel, case e negozi ci chiedono pezzi pensati per un luogo: un colore che stia con la pietra,
            una forma che non copra la vista, una serie tutta uguale e tutta diversa. Ecco alcuni lavori
            nati in fornace.
          </p>
        </header>

        <nav className="catalog-types projects-filter" aria-label="Tipo di progetto">
          {[['', 'Tutti'], ...projectCategories.map((name) => [name, name])].map(([value, label]) => (
            <button
              key={label}
              type="button"
              className={category === value ? 'is-active' : ''}
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
            >
              {label}
              <span>{value ? projects.filter((project) => project.category === value).length : projects.length}</span>
            </button>
          ))}
        </nav>

        <div className="projects-grid">
          {visible.map((project) => (
            <article className="project-card" key={project.id} id={project.id} aria-labelledby={'title-' + project.id}>
              <div className="project-card-image">
                <Photo src={project.image} alt={'Pezzi Ca’ Lumina nel progetto: ' + project.title} width="1200" height="900" />
              </div>
              <p className="project-card-meta">
                {project.category} · {project.city} · {project.year}
              </p>
              <h2 id={'title-' + project.id}>{project.title}</h2>
              <p>{project.summary}</p>
              <p className="project-card-work">{project.work}</p>
              <ul className="project-card-pieces" aria-label="Pezzi usati">
                {project.pieces.map((id) => productById[id] && (
                  <li key={id}>
                    <Link to={'/prodotto/' + id}>
                      {productById[id].name}
                      <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <section className="bespoke" id="su-misura" aria-labelledby="bespoke-title">
        <div className="container bespoke-inner">
          <div className="bespoke-copy">
            <p className="eyebrow">SU MISURA</p>
            <h2 id="bespoke-title">Hai uno spazio in mente?</h2>
            <p>
              Lavoriamo con architetti, interior designer, hotel e privati. Si parte sempre da una
              conversazione e da qualche campione da tenere in mano.
            </p>
            <ButtonLink to="/contatti#scrivici">Raccontaci il progetto</ButtonLink>
          </div>
          <ol className="bespoke-steps">
            {bespokeSteps.map(([title, text], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
