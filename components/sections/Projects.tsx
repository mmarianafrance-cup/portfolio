import Link from "next/link";

import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";


export default function Projects() {

  const projects = [
    {
      title: "BetMind",
      description:
        "Dashboard web para análise desportiva, pesquisa de equipas, estatísticas e gestão de banca.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
      ],
    },
    {
      title: "Finance Dashboard",
      description:
        "Dashboard financeiro moderno para análise e gestão de informação.",
      technologies: [
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      title: "Task Manager",
      description:
        "Aplicação de produtividade para organizar tarefas e aumentar a eficiência.",
      technologies: [
        "React",
        "TypeScript",
        "Supabase",
      ],
    },
  ];


  return (
    <section
      id="projects"
      className="px-6 py-24"
    >

      <div className="mx-auto max-w-6xl">


        <SectionTitle
          title="Projetos"
          subtitle="Alguns projetos que desenvolvi e tecnologias utilizadas."
        />


        <div className="grid gap-8 md:grid-cols-3">


          {projects.map((project) => (

            <Card key={project.title}>


              {/* Preview */}
              <div className="mb-6 flex h-48 flex-col items-center justify-center gap-2 rounded-xl bg-slate-800 text-slate-400">

                {project.title === "BetMind" ? (
                  <>
                    <span className="text-4xl">
                      ⚽
                    </span>

                    <span>
                      BetMind Dashboard
                    </span>
                  </>
                ) : (
                  <span>
                    Preview
                  </span>
                )}

              </div>



              {/* Estado BetMind */}
              {project.title === "BetMind" && (
                <span className="mb-3 inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400">
                  Em desenvolvimento
                </span>
              )}



              {/* Titulo */}
              <h3 className="mb-3 text-2xl font-bold text-white">
                {project.title}
              </h3>



              {/* Descrição */}
              <p className="mb-6 text-slate-400">
                {project.description}
              </p>



              {/* Tecnologias */}
              <div className="flex flex-wrap gap-2">

                {project.technologies.map((tech) => (

                  <span
                    key={tech}
                    className="rounded-full bg-slate-800 px-3 py-1 text-sm text-cyan-400"
                  >
                    {tech}
                  </span>

                ))}

              </div>



              {/* Link BetMind */}
              {project.title === "BetMind" && (
                <Link
                  href="/projects/betmind"
                  className="mt-6 inline-block text-cyan-400 transition hover:text-cyan-300"
                >
                  Ver projeto →
                </Link>
              )}



            </Card>

          ))}


        </div>


      </div>


    </section>
  );
}