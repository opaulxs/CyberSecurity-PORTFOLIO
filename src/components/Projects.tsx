import { ExternalLink, Github, Shield } from "lucide-react";

const projects = [
  {
    title: "Home Lab de Segurança",
    description: "Ambiente virtual para prática de pentest, segmentação de rede e testes com ferramentas de segurança.",
    tech: ["VirtualBox", "Kali Linux", "Docker"],
  },
  {
    title: "Análise de Vulnerabilidades",
    description: "Avaliação de segurança estruturada com varredura, priorização de riscos e recomendações de remediação.",
    tech: ["Nmap", "OpenVAS", "Python"],
  },
  {
    title: "Simulação SIEM & SOC",
    description: "Pipeline de ingestão de logs com regras de correlação de alertas e fluxo de triagem de incidentes.",
    tech: ["Wazuh", "Elastic Stack", "Splunk"],
  },
  {
    title: "Playbook de Resposta a Incidentes",
    description: "Procedimentos de IR documentados alinhados ao NIST — detecção, contenção, erradicação e recuperação.",
    tech: ["NIST CSF", "MITRE ATT&CK", "Markdown"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-secondary">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 red-line pl-16">
          Projetos
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-background p-8 border-2 border-transparent hover:border-accent transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold group-hover:text-accent transition-colors flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent shrink-0" />
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  <Github className="w-5 h-5 hover-red" />
                  <ExternalLink className="w-5 h-5 hover-red" />
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1 bg-secondary text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
