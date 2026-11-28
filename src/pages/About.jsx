import PageHeading from '../components/PageHeading.jsx';
import site from '../data/site.js';
import articles from '../data/articles.js';

export default function About() {
  const { about } = site;
  return <main className="content-page page-shell"><div className="content-page-inner">
    <PageHeading path="/about" />
    <section className="about-route-card" aria-label="About Samyak">
      <img src={about.photo} alt={about.photoAlt} width="180" height="180" fetchPriority="high" />
      <div><p>{about.bio}</p><dl className="about-facts">{about.facts.map((fact) => <div className="about-fact" key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl><div className="currently-strip"><strong>{about.currentlyLabel}</strong><span>{about.currently}</span></div>
        <nav className="about-social-links" aria-label="Social profiles">
          {site.contact.socials.map((social) => <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label}<span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </section>
    <section className="about-writing" aria-labelledby="about-writing-title">
      <div className="about-writing-heading"><p className="eyebrow">Writing</p><h2 id="about-writing-title">Articles</h2></div>
      <div className="article-list">
        {articles.map((article) => <article className="article-card" key={article.id}>
          <div className="article-meta"><span>{article.platform}</span><time dateTime={article.date}>{article.dateLabel}</time></div>
          <h3><a href={article.url} target="_blank" rel="noreferrer">{article.title}<span aria-hidden="true"> ↗</span></a></h3>
        </article>)}
      </div>
    </section>
  </div></main>;
}
