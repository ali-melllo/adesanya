export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-primary p-8 text-white shadow-xl md:p-12">
      <span aria-hidden="true" className="absolute -right-10 -top-10 size-44 rotate-12 bg-white/10 [clip-path:polygon(50%_0,93%_25%,93%_75%,50%_100%,7%_75%,7%_25%)]" />
      <h1 className="relative font-display text-3xl font-extrabold md:text-5xl">{title}</h1>
      <p className="relative mt-2 max-w-md text-sm opacity-90">{text}</p>
    </header>
  );
}
