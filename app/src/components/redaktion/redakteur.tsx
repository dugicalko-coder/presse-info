import type { Redakteur } from "@/lib/redaktion";

export function AuthorByline({ editor }: { editor: Redakteur }) {
  return (
    <a
      href={`/redaktion#${editor.slug}`}
      className="inline-flex items-center gap-2.5 font-medium hover:text-pi-red"
    >
      <img
        src={editor.foto}
        alt=""
        width={72}
        height={72}
        className="h-9 w-9 rounded-full object-cover"
      />
      <span>
        <span className="block leading-tight">Von {editor.name}</span>
        <span className="block font-pi-mono text-[10px] font-normal uppercase tracking-wider text-pi-faint">
          {editor.ressort}
        </span>
      </span>
    </a>
  );
}

export function AuthorBox({ editor }: { editor: Redakteur }) {
  return (
    <aside
      className="mt-12 flex gap-4 border border-pi-line bg-pi-card p-4 sm:gap-5 sm:p-6"
      aria-label="Über die Autorin oder den Autor"
    >
      <img
        src={editor.foto}
        alt={`Porträt von ${editor.name}`}
        width={864}
        height={1152}
        className="aspect-[3/4] w-24 shrink-0 object-cover sm:w-28"
      />
      <div className="min-w-0">
        <p className="font-pi-mono text-[11px] uppercase tracking-wider text-pi-red">
          {editor.ressort}
        </p>
        <p className="mt-1 font-pi-serif text-2xl font-semibold leading-tight">
          <a href={`/redaktion#${editor.slug}`} className="hover:text-pi-red">
            {editor.name}
          </a>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-pi-muted">{editor.bio}</p>
      </div>
    </aside>
  );
}

export function RedakteurCard({ editor }: { editor: Redakteur }) {
  return (
    <article
      id={editor.slug}
      className="scroll-mt-24 flex gap-4 border border-pi-line bg-pi-card sm:block"
    >
      <img
        src={editor.foto}
        alt={`Porträt von ${editor.name}, ${editor.ressort}`}
        width={864}
        height={1152}
        loading="lazy"
        className="aspect-[3/4] w-28 shrink-0 object-cover sm:w-full"
      />
      <div className="min-w-0 py-4 pr-4 sm:p-5">
        <p className="font-pi-mono text-[11px] uppercase tracking-wider text-pi-red">
          {editor.ressort}
        </p>
        <h3 className="mt-1 font-pi-serif text-2xl font-semibold leading-tight">{editor.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-pi-muted">{editor.bio}</p>
      </div>
    </article>
  );
}
