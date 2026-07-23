export default function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-8">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 md:flex-row">

        <p>
          © 2026 Mariana France. Todos os direitos reservados.
        </p>


        <div className="flex gap-6">

          <a
            href="#"
            className="transition hover:text-cyan-400"
          >
            GitHub
          </a>


          <a
            href="#"
            className="transition hover:text-cyan-400"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </footer>
  );
}