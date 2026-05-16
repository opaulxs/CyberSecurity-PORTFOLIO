const skills = [
  { category: "Operações de Segurança", items: ["SIEM", "SOC", "Resposta a Incidentes", "Threat Hunting"] },
  { category: "Infraestrutura & Redes", items: ["Linux", "Windows Server", "TCP/IP", "Firewalls"] },
  { category: "Ferramentas de Segurança", items: ["Wireshark", "Nmap", "Burp Suite", "Metasploit"] },
  { category: "Suporte & Compliance", items: ["ITIL", "Active Directory", "Service Desk", "ISO 27001"] },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 red-line pl-16">
          Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-2xl font-bold border-b-2 border-accent pb-2 inline-block">
                {skill.category}
              </h3>
              <ul className="space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className="hover-red">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
