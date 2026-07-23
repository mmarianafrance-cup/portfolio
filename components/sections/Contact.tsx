import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-4xl">

        <SectionTitle
          title="Vamos trabalhar juntos?"
          subtitle="Estou disponível para novos projetos e oportunidades."
        />


        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center backdrop-blur">

          <p className="mb-8 text-lg text-slate-400">
            Tens uma ideia ou precisas de uma aplicação web?
            Entra em contacto comigo.
          </p>


          <div className="flex justify-center">

            <Button href="mailto:mmarianafrance@gmail.com">
              Enviar Email
            </Button>

          </div>

        </div>


      </div>
    </section>
  );
}