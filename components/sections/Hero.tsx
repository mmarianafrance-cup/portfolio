"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Glow de fundo */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-400"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Disponível para projetos freelance
        </motion.div>


        {/* Nome */}
        <h1 className="mb-5 text-5xl font-bold tracking-tight text-white md:text-7xl">
          Mariana France
        </h1>


        {/* Cargo */}
        <h2 className="mb-8 text-2xl font-semibold text-slate-300 md:text-3xl">
          Frontend Developer
        </h2>


        {/* Descrição */}
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-slate-400">
          Desenvolvo aplicações web modernas utilizando React,
          Next.js, TypeScript e Tailwind CSS, focadas em performance,
          design e experiência do utilizador.
        </p>


        {/* Botões */}
        <div className="flex flex-wrap justify-center gap-4">

          <Button href="#projects">
            Ver Projetos
          </Button>

          <Button variant="secondary" href="#contact">
            Contactar
          </Button>

        </div>


        {/* Tecnologias */}
        <div className="mt-14 flex flex-wrap justify-center gap-4 text-sm text-slate-400">

          <span>React</span>
          <span>•</span>
          <span>Next.js</span>
          <span>•</span>
          <span>TypeScript</span>
          <span>•</span>
          <span>Tailwind CSS</span>

        </div>


      </motion.div>

    </section>
  );
}