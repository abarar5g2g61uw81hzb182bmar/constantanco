export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Constant AN Co.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-500">
          UI cleared. Business details are in{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">
            docs/brief.md
          </code>
          . New design will be built from your next reference.
        </p>
      </div>
    </main>
  );
}
