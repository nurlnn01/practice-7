
interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export default function TestimonialCard({
  quote,
  author,
  role,
}: TestimonialCardProps) {
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
      <div className="mb-4 text-lg tracking-widest text-amber-400" aria-label="5 out of 5 stars">
        ★★★★★
      </div>

      <blockquote className="leading-7 text-slate-600">
        “{quote}”
      </blockquote>

      <figcaption className="mt-6 font-bold text-slate-900">
        {author}
        <span className="mt-1 block text-sm font-normal text-slate-500">
          {role}
        </span>
      </figcaption>
    </figure>
  );
}
