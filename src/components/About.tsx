const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 red-line pl-16">
          Sobre
        </h2>
        
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            Sou Paulo Lima, Analista de Cybersecurity e profissional de Suporte Técnico 
            focado em proteger sistemas, dados e usuários. Combino experiência prática em 
            suporte com operações de segurança — monitoramento de ameaças, resposta a 
            incidentes e fortalecimento da resiliência organizacional.
          </p>
          
          <p>
            Trabalho com ferramentas SIEM, gestão de vulnerabilidades, fundamentos de redes 
            e práticas de infraestrutura segura. Minha formação em análise de sistemas me 
            permite conectar suporte técnico e segurança — documentando incidentes, 
            reforçando endpoints e aplicando princípios de DevSecOps.
          </p>

          <p>
            Quando não estou em plantão, monto home labs, estudo threat intelligence e me 
            mantenho atualizado com CVEs, MITRE ATT&CK e frameworks como NIST e ISO 27001.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
