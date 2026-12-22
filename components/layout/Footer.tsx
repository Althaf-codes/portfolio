import { site } from '@/data/site';
export function Footer(){
  return <footer className="credits">
    <div className="container">
      <span className="eyebrow">THE END · FOR NOW</span>
      <h2>Planned, then <em>built.</em></h2>
      <dl className="credit-roll">
        <div><dt>Written & directed by</dt><dd>Althafar Ali</dd></div>
        <div><dt>Planning & design</dt><dd>Althafar Ali</dd></div>
        <div><dt>Engineering</dt><dd>Althafar Ali</dd></div>
        <div><dt>Filmed on location in</dt><dd>India · working worldwide</dd></div>
        <div><dt>Coming soon</dt><dd>Building in public, on video</dd></div>
      </dl>
      <div className="credits-bottom">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={site.github}>GitHub</a>
        {site.linkedin&&<a href={site.linkedin}>LinkedIn</a>}
        {site.resume&&<a href={site.resume} download>Resume</a>}
        <span>© 2026 Althafar Ali</span>
      </div>
    </div>
  </footer>;
}
