import { projects } from '../portfolioData.js';
import { asset, useLastPush } from '../hooks.js';
import Sketch from './Sketches.jsx';
import Dialog from './Dialog.jsx';

function Links({ project }) {
  return (
    <>
      {project.repo && <a className="btn" href={project.repo} target="_blank" rel="noreferrer">Code ↗</a>}
      {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
    </>
  );
}

function Project({ project, hidden, onOpen }) {
  const pushed = useLastPush(project.repo);
  return (
    <article className="project" id={`project-${project.id}`} hidden={hidden}>
      <div>
        <p className="kind">{project.kind}</p>
        <h3>{project.title}</h3>
        <p className="summary">{project.summary}</p>
        <ul className="built">{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
        <p className="stack"><span className="sr-only">Built with </span>{project.stack.join(' · ')}</p>
        {pushed && <p className="pushed">Last pushed to GitHub on {pushed}</p>}
        <div className="actions">
          <button className="btn" onClick={() => onOpen(project)} aria-label={`Details of ${project.title}`}>Details</button>
          <Links project={project} />
        </div>
      </div>
      {/* Kept mounted while filtered, so what a visitor typed or drew is not lost. */}
      <Sketch type={project.sketch} />
    </article>
  );
}

export default function Projects({ filter, setFilter, selected, onOpen, onClose }) {
  const kinds = ['All', ...new Set(projects.map((p) => p.kind))];
  const shown = projects.filter((p) => filter === 'All' || p.kind === filter);
  return (
    <section className="section wrap" id="work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">Selected work</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {kinds.map((k) => (
            <button key={k} className="chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>{k}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{shown.length} of {projects.length} projects shown</p>
      {projects.map((p) => (
        <Project key={p.id} project={p} hidden={!shown.includes(p)} onOpen={onOpen} />
      ))}

      {selected && (
        <Dialog label={selected.title} onClose={onClose}>
          <button className="btn small close" onClick={onClose}>Close</button>
          <p className="kind">{selected.kind}</p>
          <h3>{selected.title}</h3>
          {selected.image && <img className="shot" src={asset(selected.image)} alt={`Screenshot of ${selected.title}`} />}
          <p>{selected.summary}</p>
          <h4>What it includes</h4>
          <ul>{selected.built.map((b) => <li key={b}>{b}</li>)}</ul>
          <h4>Built with</h4>
          <p>{selected.stack.join(', ')}</p>
          {selected.role && <><h4>My role</h4><p>{selected.role}</p></>}
          {selected.learned && <><h4>What I learned</h4><p>{selected.learned}</p></>}
          <div className="actions"><Links project={selected} /></div>
        </Dialog>
      )}
    </section>
  );
}
