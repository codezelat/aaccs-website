import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="summit-container">
        <div className="mx-auto max-w-xl text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-[#1760BD]">
            <span className="slash-mark" aria-hidden="true" />
            <span>404 · PAGE NOT FOUND</span>
          </p>
          <h1 className="mt-3 font-display text-[38px] leading-[1.1] font-bold text-[#0B1427] sm:text-[48px]">
            We could not find that page.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#50627A]">
            The link may have moved, or you may be looking for a summit section on the main
            overview page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
            >
              Go to summit home
            </Link>
            <Link
              href="/partners/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-[#DCE5F0] bg-white px-5 py-3 text-[15px] font-semibold text-[#0B1427] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
            >
              Partnership guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
