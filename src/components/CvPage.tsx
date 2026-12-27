import { contactLinks } from '../contacts';
import { Icon } from './Icons';
import Publications from './Publications';

type TimelineEntry = {
  title: string;
  detail: string;
  dates: string;
};

const employment: TimelineEntry[] = [
  { title: 'Netlight', detail: 'Consultant and software engineer', dates: '2026 – Present' },
  { title: 'adesso SE', detail: 'Project Manager and Senior Consultant', dates: '2019 – 2026' },
  { title: 'Apple Retail Germany', detail: 'Technical Specialist and Sales Specialist', dates: 'Sep 2018 – Feb 2019' },
  { title: 'FidesSecur', detail: 'Assistant · Credit and device protection insurance', dates: 'Jun – Sep 2017' },
  { title: 'IKEA, Sydney', detail: 'Co-worker · Textiles, bathrooms and warehouse', dates: 'Sep – Dec 2016' },
  { title: 'FidesSecur', detail: 'Assistant · Property and fire insurance', dates: 'Jun – Aug 2016' },
];

const education: TimelineEntry[] = [
  { title: 'M.Sc. Computer Science', detail: 'Technical University of Munich', dates: '2021 – 2024' },
  { title: 'B.Sc. Computer Science', detail: 'Technical University of Munich', dates: '2017 – 2021' },
  { title: 'Abitur', detail: 'Private Business High School, Weilheim', dates: '2012 – 2016' },
];

const placements: TimelineEntry[] = [
  { title: 'Airbus Central Research', detail: 'Master’s thesis · Satellite communications', dates: 'Nov 2023 – May 2024' },
  { title: 'DigitalService des Bundes', detail: 'Engineering Fellow · Tech4Germany', dates: 'Aug – Nov 2022' },
  { title: 'Avi Medical', detail: 'Software Engineer · Medical applications', dates: 'Apr – Jul 2022' },
  { title: 'fortiss', detail: 'Research Intern · Public sector innovation', dates: 'Apr – Jul 2022' },
  { title: 'Klinikum rechts der Isar', detail: 'Agile Coach · TUM iPraktikum', dates: 'Oct 2019 – Mar 2020' },
  { title: 'MaxLab · Max Planck Institute', detail: 'Molecular Biology Lab Assistant Intern', dates: 'Apr 2015' },
  { title: 'Klappt Meister-Service', detail: 'Technical Support Intern', dates: 'Jun 2013' },
  { title: 'Roche Diagnostics', detail: 'Biology Lab Assistant Intern', dates: 'Apr 2013' },
  { title: 'FidesSecur', detail: 'IT Department Intern', dates: 'Feb 2013' },
];

function Timeline({ heading, entries }: { heading: string; entries: TimelineEntry[] }) {
  return (
    <section>
      <h2 className="eyebrow">{heading}</h2>
      <ol className="cv-timeline">
        {entries.map(({ title, detail, dates }) => (
          <li key={`${title}-${dates}`}>
            <span className="cv-dates">{dates}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function CvPage() {
  return (
    <article className="page-shell cv-page">
      <header>
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow">Curriculum vitae</span>
          <button className="text-link" onClick={() => window.print()}>
            <Icon name="file" /> Print or save PDF
          </button>
        </div>
        <h1 className="display-title">Valentin Hartig</h1>
        <p className="body-copy">Consultant and software engineer · Munich, Germany</p>
        <div className="cv-contact">
          {contactLinks.filter(contact => contact.icon !== 'file').map(({ label, icon, href }) => (
            <a key={label} href={href} className="text-link">
              <Icon name={icon} /> {label}
            </a>
          ))}
          <a className="text-link cv-publications-link" href="#publications">
            Publications <Icon name="arrow" className="rotate-90" />
          </a>
          <a className="hidden print:inline" href="https://vlh.social/">vlh.social</a>
        </div>
      </header>
      <div className="cv-columns">
        <div className="cv-history">
          <Timeline heading="Employment" entries={employment} />
          <Timeline heading="Education" entries={education} />
        </div>
        <Timeline heading="Internships and fellowships" entries={placements} />
        <Publications />
        <section>
          <h2 className="eyebrow">Certifications earned</h2>
          <ul className="cv-list">
            <li><span>SAFe 6 Lean Portfolio Manager</span><time dateTime="2025-06">Jun 2025</time></li>
            <li><span>SAFe 6 Agilist</span><time dateTime="2025-05">May 2025</time></li>
            <li><span>IREB Requirements Engineering · Foundation Level</span><time dateTime="2025-01">Jan 2025</time></li>
            <li><span>SAFe Product Owner / Product Manager</span><time dateTime="2024-12">Dec 2024</time></li>
          </ul>
        </section>
        <section>
          <h2 className="eyebrow">Languages</h2>
          <dl className="cv-list">
            <div><dt>German</dt><dd>Native</dd></div>
            <div><dt>English</dt><dd>C1</dd></div>
            <div><dt>French</dt><dd>B1+</dd></div>
          </dl>
        </section>
      </div>
    </article>
  );
}
