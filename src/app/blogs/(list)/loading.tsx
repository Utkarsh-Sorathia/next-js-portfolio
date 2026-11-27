// Skeleton for /blogs: same header and grid as the real page, so nothing jumps when it loads.
export default function Loading() {
  return (
    <section
      className="mx-auto max-w-[84rem] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10"
      aria-busy="true"
      aria-label="Loading posts"
    >
      <div className="h-3 w-32 rounded-full bg-raised" />
      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full max-w-xl">
          <div className="h-3 w-24 rounded-full bg-raised" />
          <div className="mt-5 h-12 w-4/5 rounded-2xl bg-raised sm:h-16" />
          <div className="mt-5 h-4 w-full rounded-full bg-raised" />
          <div className="mt-2 h-4 w-2/3 rounded-full bg-raised" />
        </div>
        <div className="h-12 w-full rounded-full bg-raised lg:w-80" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="glass glass-lite animate-pulse rounded-3xl p-2.5">
            <div className="aspect-video rounded-2xl bg-raised" />
            <div className="px-3.5 pb-3.5 pt-5">
              <div className="h-3 w-28 rounded-full bg-raised" />
              <div className="mt-4 h-5 w-11/12 rounded-full bg-raised" />
              <div className="mt-2 h-5 w-2/3 rounded-full bg-raised" />
              <div className="mt-5 h-3 w-full rounded-full bg-raised" />
              <div className="mt-2 h-3 w-4/5 rounded-full bg-raised" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
