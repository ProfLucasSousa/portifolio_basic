export default function About() {
  return (
    <section id="about" className="section-y container-px">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-bold">Sobre mim</h2>
          <p className="mt-2 opacity-80">
            Breve bio com foco no que você resolve: performance, acessibilidade, produtos.
          </p>
        </div>
        <img src="/portrait.png" alt="Foto de perfil" className="w-40 h-40 rounded-2xl mx-auto md:mx-0 object-cover"/>
      </div>
    </section>
  )
}