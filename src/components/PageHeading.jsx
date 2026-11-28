import site from '../data/site.js';

export default function PageHeading({ path }) {
  const page = site.sections.find((section) => section.path === path);
  return <header className="content-heading">
    <p className="eyebrow">Samyak’s room / {page.label}</p>
    <h1>{page.title}</h1>
    <p className="content-lede">{page.description}</p>
  </header>;
}
