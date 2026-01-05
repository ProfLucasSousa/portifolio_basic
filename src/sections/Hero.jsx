import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-6xl font-extrabold bg-gradient-to-r from-brand-500 to-purple-500 bg-clip-text text-transparent"
      >
        Olá, eu sou <span className="text-brand-600">Seu Nome</span>
      </motion.h1>
      <p className="mt-3 opacity-80 max-w-2xl mx-auto">
        Desenvolvedor Front-end focado em React, acessibilidade e UX.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <a href="#projects" className="px-4 py-2 rounded-xl bg-brand-600 text-white">Ver projetos</a>
        <a href="#contact" className="px-4 py-2 rounded-xl border">Contato</a>
      </div>
    </section>
  )
}