export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-8 print:hidden dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-extrabold tracking-tight text-[#0f294a] dark:text-white">
              TM Bhinder – English Revision Lab
            </p>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Technology should serve learning, not dominate it.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Class 10 | Term 1 | BISE Lahore · Offline Progress Saved Locally
          </p>
        </div>
        <p className="border-t border-slate-100 pt-3 text-center text-xs text-slate-500 sm:text-left dark:border-slate-800/80 dark:text-slate-400">
          This is an independent learning and practice resource. It is not an official website of BISE Lahore or PECTAA.
        </p>
      </div>
    </footer>
  );
}
