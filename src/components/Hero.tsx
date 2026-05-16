import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
      <div className="absolute top-20 right-20 w-32 h-0.5 bg-accent animate-slide-in-left" />
      <div className="absolute bottom-32 left-20 w-24 h-0.5 bg-accent animate-slide-in-left" style={{ animationDelay: "0.2s" }} />
      <div className="absolute top-1/2 right-32 w-16 h-0.5 bg-accent rotate-90 animate-fade-in" style={{ animationDelay: "0.4s" }} />
      
      <div className="max-w-6xl mx-auto text-center animate-fade-in">
        <div className="mb-8">
          <span className="text-accent text-xl font-semibold tracking-wider">HELLO!</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none">
          PORTFÓLIO
        </h1>
        
        <div className="flex items-center justify-center gap-4 mb-12 text-lg md:text-xl font-medium">
          <span>Cybersegurança</span>
          <span className="text-accent">✱</span>
          <span>Suporte Técnico</span>
          <span className="text-accent">✱</span>
          <span>SOC</span>
        </div>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Analista de Cybersecurity & Suporte Técnico | SIEM • Resposta a Incidentes • Redes • DevSecOps
        </p>

        <div className="flex gap-6 justify-center items-center">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-primary text-primary-foreground font-semibold hover:bg-accent transition-colors duration-300"
          >
            Ver Projetos
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border-2 border-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
          >
            Contato
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
