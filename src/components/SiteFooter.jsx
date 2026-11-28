import site from '../data/site.js';

export default function SiteFooter() {
  return <footer className="site-footer">
    <a className="site-footer-github" href={site.contact.github} target="_blank" rel="noreferrer" aria-label={`GitHub profile, ${site.contact.githubHandle}`}>
      {site.contact.githubHandle}
    </a>
    <p>{site.footer.credit}</p>
    <p className="site-footer-copyright">{site.footer.copyright}</p>
  </footer>;
}
