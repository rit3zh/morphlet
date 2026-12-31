import type { Child } from 'hono/jsx';

interface IRow {
  /** The first cell: a link when there's a page for it, code when there isn't. */
  term: string;
  href?: string;
  cells: Array<string>;
}

/** A quiet table on a tile: faint headings, the first column in ink. */
function Table({ columns, rows }: { columns: Array<string>; rows: Array<IRow> }) {
  return (
    <div class="table">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ term, href, cells }) => (
            <tr key={term}>
              <td>{href ? <a href={href}>{term}</a> : <code>{term}</code>}</td>
              {cells.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface IProp {
  name: string;
  type: string;
  fallback?: string;
  note: Child;
}

/** A component's props: name, type and default on one line, what it does below. */
function Props({ props }: { props: Array<IProp> }) {
  return (
    <dl class="props">
      {props.map((prop) => (
        <div key={prop.name}>
          <dt>
            <code>{prop.name}</code>
            <code class="type">{prop.type}</code>
            {prop.fallback && (
              <code class="fallback">
                <span class="sr">Default: </span>
                {prop.fallback}
              </code>
            )}
          </dt>
          <dd>{prop.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export { Props, Table };
export type { IProp };
