import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";

export default function Skills() {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Supabase",
    "Git",
    "GitHub",
  ];

  return (
    <section
      id="skills"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        <SectionTitle
          title="Skills"
          subtitle="Tecnologias e ferramentas que utilizo no desenvolvimento."
        />


        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">

          {skills.map((skill) => (
            <Card key={skill}>
              <h3 className="text-center text-lg font-semibold text-white">
                {skill}
              </h3>
            </Card>
          ))}

        </div>

      </div>
    </section>
  );
}