/** The rule above the mantra draws itself the way the mantra describes. */
export default function Footer() {
  return (
    <footer className="mt-24 sm:mt-32">
      <div aria-hidden="true" className="slow-rule h-px bg-subtle" />
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-6 text-muted sm:pl-36">
        <p>slowly, then all at once.</p>
        {/* A generated text file, so a plain link rather than client navigation. */}
        <a
          href="/index.md"
          className="focus-ring text-sm leading-6 transition-colors hover:text-foreground"
        >
          index.md
        </a>
      </div>
    </footer>
  );
}
