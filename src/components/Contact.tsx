import { Mail, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Vamos proteger algo juntos?
        </h2>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Aberto a vagas em cybersecurity, posições em SOC e oportunidades em suporte técnico. 
          Entre em contato e vamos conversar sobre como posso ajudar a proteger seu ambiente.
        </p>

        <a 
          href="mailto:opaulxs@gmail.com" 
          className="inline-flex items-center gap-3 px-12 py-5 bg-accent text-accent-foreground text-lg font-bold hover:opacity-90 transition-opacity mb-16"
        >
          <Mail className="w-6 h-6" />
          opaulxs@gmail.com
        </a>

        <div className="flex justify-center gap-8 pt-12 border-t-2 border-border">
          <a href="https://github.com/opaulxs" className="hover-red" target="_blank" rel="noopener noreferrer">
            <Github className="w-8 h-8" />
          </a>
          <a href="https://linkedin.com/in/opaulxs" className="hover-red" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-8 h-8" />
          </a>
        </div>

        <p className="mt-16 text-sm text-muted-foreground">
          © 2026 Paulo Lima. Todos os direitos reservados.
        </p>
      </div>
    </section>
  );
};

export default Contact;
