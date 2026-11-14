import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Props {
  page: number;
  pageCount: number;
  total: number;
  onPage: (page: number) => void;
}

// Page numbers to show: first, last, and the current page with one neighbour
// each side; gaps become "…".
function pageList(page: number, pageCount: number): (number | '…')[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
    out.push(p);
  });
  return out;
}

const btn = 'w-11 h-11 rounded-full font-label-md text-label-md flex items-center justify-center transition-colors';

export default function Pagination({ page, pageCount, total, onPage }: Props) {
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="w-full py-space-md flex flex-col md:flex-row items-center justify-between gap-space-md bg-surface-container-low px-space-lg rounded-2xl"
    >
      <p className="font-label-md text-label-md text-outline">
        Page <span className="font-bold text-on-surface">{page}</span> of{' '}
        <span className="font-bold text-on-surface">{pageCount}</span> ({total} pieces)
      </p>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className={`${btn} bg-surface-container-lowest text-on-surface hover:bg-primary-container hover:text-on-primary disabled:opacity-40 disabled:pointer-events-none`}
        >
          <ArrowLeft size={18} />
        </button>
        {pageList(page, pageCount).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className="px-1 text-outline">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPage(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`${btn} ${
                p === page
                  ? 'bg-primary-container text-on-primary font-bold'
                  : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              {p}
            </button>
          ),
        )}
        <button
          onClick={() => onPage(page + 1)}
          disabled={page === pageCount}
          aria-label="Next page"
          className={`${btn} bg-surface-container-lowest text-on-surface hover:bg-primary-container hover:text-on-primary disabled:opacity-40 disabled:pointer-events-none`}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </nav>
  );
}
