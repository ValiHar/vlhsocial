import { Icon } from './Icons';

const papers = [
  {
    title: 'Segment Routing based on Geographic Checkpoints',
    venue: 'ACM LEO-NET',
    date: 'Nov 2024',
    doi: '10.1145/3697253.3697268',
  },
  {
    title: 'A Digital Vaccination Pass Using Fast Healthcare Interoperability Resources: A Proof of Concept',
    venue: 'Digital · MDPI',
    date: 'Apr 2024',
    doi: '10.3390/digital4020019',
  },
];

export default function Publications() {
  return (
    <section className="publications" id="publications" aria-labelledby="publication-heading">
      <h2 className="eyebrow" id="publication-heading">Publications</h2>
      <ul className="publication-list">
        {papers.map(({ title, venue, date, doi }) => (
          <li key={doi}>
            <a className="link-row" href={`https://doi.org/${doi}`}>
              <span>{title}<small>{venue} · {date}</small></span>
              <Icon name="arrow" className="-rotate-45" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
