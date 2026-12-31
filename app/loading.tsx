export default function Loading() {
  return (
    <div role="status" className="grid min-h-[70dvh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-48">
          <span aria-hidden="true" className="absolute inset-3 animate-spin rounded-full border-4 border-dashed border-primary/40 [animation-duration:6s]" />
          {["🎮", "🎁", "🔑", "🎧"].map((e, i) => (
            <span key={e} aria-hidden="true" className="orbiter absolute inset-0 text-2xl" style={{ animationDelay: `${-i}s` }}><span className="absolute left-1/2 top-0 -translate-x-1/2">{e}</span></span>
          ))}
          <img src="/images/mascot/mascot.webp" alt="" className="mascot-hop absolute inset-8 size-32 object-contain" />
        </div>
        <span aria-hidden="true" className="mascot-shadow h-2 w-24 rounded-full bg-black/25" />
        <p className="font-display text-lg font-extrabold">Fetching your loot<span className="loading-dots" /></p>
      </div>
    </div>
  );
}
