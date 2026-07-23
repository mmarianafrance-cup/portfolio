import Button from "@/components/ui/Button";

export default function BetMindPage() {
  return (
    <main className="min-h-screen px-6 py-24">

      <div className="mx-auto max-w-5xl">


        {/* Cabeçalho */}
        <div className="mb-12">

          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Projeto em desenvolvimento
          </span>


          <h1 className="mt-6 text-5xl font-bold text-white">
            BetMind
          </h1>


          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Dashboard web focado em análise desportiva,
            estatísticas de equipas e gestão de banca.
          </p>

        </div>



        {/* Preview */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

          <div className="flex h-96 flex-col items-center justify-center gap-4">

            <span className="text-6xl">
              ⚽
            </span>


            <span className="text-xl text-slate-400">
              BetMind Dashboard Preview
            </span>

          </div>

        </div>



        {/* Informação */}
        <div className="grid gap-10 md:grid-cols-2">


          {/* Sobre */}
          <div>

            <h2 className="mb-4 text-2xl font-bold text-white">
              Sobre o projeto
            </h2>


            <p className="leading-8 text-slate-400">
              A BetMind é uma aplicação web criada para
              organizar informação desportiva, permitindo
              pesquisar equipas, analisar dados e gerir uma
              banca de apostas de forma simples e intuitiva.
            </p>

          </div>



          {/* Tecnologias */}
          <div>

            <h2 className="mb-4 text-2xl font-bold text-white">
              Tecnologias utilizadas
            </h2>


            <div className="flex flex-wrap gap-3">

              {[
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Supabase",
              ].map((tech) => (

                <span
                  key={tech}
                  className="rounded-full bg-slate-800 px-4 py-2 text-sm text-cyan-400"
                >
                  {tech}
                </span>

              ))}

            </div>

          </div>


        </div>



        {/* Funcionalidades */}
        <div className="mt-12">

          <h2 className="mb-4 text-2xl font-bold text-white">
            Funcionalidades
          </h2>


          <ul className="space-y-3 text-slate-400">

            <li>
              ⚽ Pesquisa e análise de equipas
            </li>

            <li>
              📊 Organização de estatísticas
            </li>

            <li>
              💰 Gestão de banca
            </li>

            <li>
              🔐 Integração com base de dados
            </li>

          </ul>

        </div>



        {/* Desafios */}
        <div className="mt-12">

          <h2 className="mb-4 text-2xl font-bold text-white">
            Desafios do projeto
          </h2>


          <p className="leading-8 text-slate-400">
            Desenvolvimento de uma interface moderna,
            criação de componentes reutilizáveis,
            organização de dados e integração de
            funcionalidades dinâmicas utilizando
            tecnologias modernas de desenvolvimento web.
          </p>

        </div>



        {/* Voltar */}
        <div className="mt-12">

          <Button href="/">
            Voltar ao portefólio
          </Button>

        </div>


      </div>

    </main>
  );
}