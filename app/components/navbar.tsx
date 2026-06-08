"use client";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-slate-950/60 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">

        <h1 className="font-bold text-xl gradient-text">
          Jade.dev
        </h1>

        <ul className="hidden md:flex gap-8 text-sm">
          <li>
            <a href="#hero">Inicio</a>
          </li>

          <li>
            <a href="#about">Sobre mí</a>
          </li>

          <li>
            <a href="#skills">Skills</a>
          </li>

          <li>
            <a href="#projects">Proyectos</a>
          </li>

          <li>
            <a href="#contact">Contacto</a>
          </li>
        </ul>

      </div>
    </nav>
  );
}