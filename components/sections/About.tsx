import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          title="Sobre Mim"
          subtitle="Conhece um pouco mais sobre o meu percurso e as minhas competências."
        />


        <div className="grid gap-6 md:grid-cols-3">


          <Card>
            <div className="mb-4 text-3xl">
              🎓
            </div>

            <h3 className="mb-2 text-xl font-semibold text-white">
              Formação
            </h3>

            <p className="text-slate-400">
              Estudante de Economia na Universidade do Minho,
              com interesse crescente no desenvolvimento web.
            </p>
          </Card>



          <Card>
            <div className="mb-4 text-3xl">
              💻
            </div>

            <h3 className="mb-2 text-xl font-semibold text-white">
              Desenvolvimento
            </h3>

            <p className="text-slate-400">
              Crio aplicações modernas utilizando React,
              Next.js, TypeScript e Tailwind CSS.
            </p>
          </Card>



          <Card>
            <div className="mb-4 text-3xl">
              🚀
            </div>

            <h3 className="mb-2 text-xl font-semibold text-white">
              Objetivo
            </h3>

            <p className="text-slate-400">
              Criar soluções digitais com bom design,
              performance e uma excelente experiência.
            </p>
          </Card>


        </div>

      </div>
    </section>
  );
}