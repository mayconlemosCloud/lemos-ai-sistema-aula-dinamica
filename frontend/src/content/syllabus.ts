import type { Discipline } from "./types";

/* Assuntos do edital ANPD 2026, cargo 4 (TI). Um assunto por linha, com as palavras do edital encurtadas.
   O texto do assunto é a chave do progresso salvo: mudar o texto perde a marcação dele. fase 1 = começar por aqui. */
const ROWS: [nome: string, fase: number, grupo: Discipline["grupo"], itens: string][] = [
  [
    "Português",
    1,
    "básica",
    `Compreensão e interpretação de textos
Tipos e gêneros textuais
Ortografia oficial
Coesão: referência, substituição e repetição
Conectivos e sequência do texto
Tempos e modos verbais
Classes de palavras
Coordenação entre orações e termos
Subordinação entre orações e termos
Pontuação
Concordância verbal e nominal
Regência verbal e nominal
Crase
Colocação dos pronomes átonos
Significação das palavras
Substituição de palavras e trechos
Reorganização de orações e períodos
Reescrita em outros gêneros e níveis de formalidade
Redação oficial: aspectos gerais
Redação oficial: finalidade de cada documento
Redação oficial: linguagem e formato`,
  ],
  [
    "Ética pública",
    3,
    "básica",
    `Decreto 1.171: fundamentos da ética pública
Conflitos entre valores em decisões públicas
Lei 8.112: deveres profissionais
Autonomia técnica e limites da obediência
Uso adequado de informação e recursos públicos
Conflito de interesses (Lei 12.813, arts. 3º a 5º, 8º e 10)
Impedimento e suspeição (Lei 9.784, arts. 18 a 21)`,
  ],
  [
    "Noções de regulação",
    3,
    "básica",
    `Papel regulador do Estado: objetivos e instrumentos
Regulação econômica e social
Externalidades, bens públicos e bens comuns
Assimetria de informação: seleção adversa e perigo moral
Falhas de mercado e barreiras de entrada
Falhas de governo; desregulação e re-regulação
Lei das Agências Reguladoras (Lei 13.848)
Governança regulatória
Intervenções e estratégias regulatórias
Agenda regulatória, participação e controle social
Planejamento, monitoramento e revisão da agenda
Avaliação de resultado regulatório
Regulação responsiva
Agências: histórico, conceito, características e controle
Agências federais: estrutura, autonomia e poder normativo
Dados, tecnologia e IA na regulação e na fiscalização
Limites e riscos de novas tecnologias no setor público
LINDB (arts. 20 a 30)
Lei da Liberdade Econômica (Lei 13.874)`,
  ],
  [
    "Direito administrativo",
    2,
    "básica",
    `Conceito e fontes
Regime jurídico-administrativo
Princípios expressos e implícitos
Ato: conceito, requisitos e atributos
Ato: classificação e espécies
Cassação, anulação, revogação e convalidação
Decadência administrativa
Agentes públicos: Lei 8.112
Agentes públicos na Constituição
Poderes hierárquico, disciplinar, regulamentar e de polícia
Uso e abuso do poder
Centralização, descentralização e desconcentração
Administração direta e indireta
Autarquias, fundações, empresas públicas e sociedades de economia mista
Controle pela própria administração
Controle judicial
Controle legislativo
Improbidade administrativa (Lei 8.429)
Processo administrativo (Lei 9.784)
Competência, delegação e avocação
Lei de Acesso à Informação (Lei 12.527)
Decretos 7.724 e 7.845 (acesso e sigilo)
Lei 9.986: dirigentes, mandato e quarentena`,
  ],
  [
    "Proteção de dados e ambiente digital",
    1,
    "básica",
    `Privacidade e proteção de dados como direito fundamental
LGPD: conceitos e quando se aplica
Dados pessoais, sensíveis, anonimizados e pseudonimização
LGPD: princípios
LGPD: hipóteses legais para tratar dados
LGPD: direitos dos titulares
Controlador, operador e responsabilidades
Encarregado e Resolução CD/ANPD 18/2024
Segurança, boas práticas e comunicação de incidentes
Transferência internacional de dados
Fiscalização e sanções
Proteção de dados no setor público
Proteção integral e melhor interesse da criança
Direitos de crianças e adolescentes no ambiente digital
Dados pessoais de crianças e adolescentes
ECA Digital (Lei 15.211 e Decreto 12.880): a quem se aplica
Perfilamento, caixas de recompensa e lojas de aplicativos
Configuração protetiva, gestão de riscos e uso compulsivo
Aferição de idade
Supervisão parental
Jogos, publicidade digital e redes sociais
Violações graves, denúncia e remoção de conteúdo
ECA Digital: transparência, governança e sanções
Marco Civil da Internet e Decretos 12.975 e 12.976/2026
ANPD no Marco Civil e proteção de mulheres no ambiente digital
Responsabilidade das plataformas e interpretação do STF
Plataformas: transparência, denúncia e riscos sistêmicos
ANPD: competências e atuação
Regimento interno da ANPD (Resolução 36/2026)`,
  ],
  [
    "Segurança da informação",
    1,
    "TI",
    `Autenticação, autorização e gestão de identidades
Login único (SSO) e SAML
OAuth 2.0 e OpenID Connect
Múltiplos fatores (MFA) e FIDO2/WebAuthn
Biometria: comportamento, rosto, íris, voz e digital
Desenvolvimento seguro: SDL e CLASP
OWASP Top 10
Segurança de contêineres: Docker, Kubernetes e execução
OSINT
Esteganografia
Coleta de evidências digitais
Cadeia de custódia
ISO 27001:2022
ISO 27002:2022
CIS Controls
NIST Cybersecurity Framework`,
  ],
  [
    "Segurança de redes e defesa cibernética",
    2,
    "TI",
    `Firewall
IDS e IPS
Antivírus, EDR e XDR
SIEM e SOAR
NAT, proxy e VPN
IPSEC e DNSSEC
E-mail seguro: SPF, DKIM e DMARC
Wi-Fi seguro: WEP, WPA, WPA2 e WPA3
EAP, 802.1X e autenticação por contexto
Sniffers e traffic shaping
DoS, DDoS, botnets, ping da morte e UDP flood
Phishing e zero-day
MAC flooding, IP spoofing, ARP spoofing e DNS poisoning
Buffer overflow
SQL injection e XSS
MITRE ATT&CK
Ameaças persistentes avançadas (APTs)
Política Nacional de Cibersegurança (PNCiber)
Política Nacional de Segurança da Informação (PNSI)
Estratégia Nacional de Cibersegurança (E-Ciber)
Programa de Privacidade e Segurança da SGD/MGI`,
  ],
  [
    "Criptografia",
    2,
    "TI",
    `Simétrica e assimétrica
RSA e ECC
AES, 3DES, IDEA, Twofish, Blowfish e RC4
Modos de operação de cifras
Diffie-Hellman
Protocolo Signal
Certificação digital
Hash: MD5, SHA-1, SHA-2 e SHA-3
Colisões de hash
Força bruta, criptoanálise e canal lateral
Texto conhecido, texto escolhido e MITM
Blockchain e criptomoedas`,
  ],
  [
    "Vírus e engenharia reversa",
    3,
    "TI",
    `Vírus, worm e trojan
Keylogger, spyware e adware
Backdoor e rootkit
Ransomware
Fileless e polimórfico
Análise estática e dinâmica
Sandboxing
Ofuscação e compactadores de código
Descompiladores
Debuggers
Linguagem Assembly`,
  ],
  [
    "Banco de dados",
    2,
    "TI",
    `Arquitetura, modelo lógico e representação física
Bancos relacionais
SQLite e bancos embarcados
SQL
Transações
Análise de logs
NoSQL
Bancos multidimensionais`,
  ],
  [
    "Inteligência artificial",
    3,
    "TI",
    `Aprendizado supervisionado
Aprendizado não supervisionado e semi-supervisionado
Aprendizado por reforço
Análise preditiva
Redes neurais e deep learning
Processamento de linguagem natural
Grandes modelos de linguagem (LLMs)
IA generativa`,
  ],
  [
    "Programação",
    3,
    "TI",
    `HTML, XML e JSON
APIs REST
GraphQL
C
Java
JavaScript
Python
Classes, objetos e herança
Polimorfismo e sobrecarga
Tipos de dados, funções e procedimentos
Estruturas de controle de fluxo
Montadores, compiladores, ligadores e interpretadores
Análise estática de código: SonarQube`,
  ],
  [
    "Sistemas operacionais e investigação digital",
    2,
    "TI",
    `Kernel, memória, arquivos e E/S
Middleware
NTFS, FAT32 e exFAT
EXT3, EXT4 e XFS
Recuperação de arquivos apagados
Recuperação de dados na nuvem (AWS, Azure e Google)
Windows
Linux
Android
iOS
Permissões, sandboxing e criptografia de dados`,
  ],
  [
    "Redes e nuvem",
    1,
    "TI",
    `Tipos, tecnologias e topologias
Comunicação e comutação: circuitos, pacotes e células
Hub, switch, roteador e outros equipamentos
Modelo OSI
Arquitetura TCP/IP
Cliente-servidor e P2P
Ethernet
Wi-Fi (802.11), Bluetooth e rede celular
IP, ARP e ICMP
TCP, UDP e SCTP
TLS e SSL
OSPF e BGP
DNS e DHCP
FTP, SFTP e SSH
HTTP e HTTPS
SMTP, IMAP e POP3
Rede TOR
Nuvem: modelos de serviço
Nuvem: modelos de implantação
Nuvem: infraestrutura, armazenamento e serviços`,
  ],
  [
    "Governança e leis de TI",
    3,
    "TI",
    `ITIL 4
Marco Civil: responsabilidade dos provedores
Marco Civil: guarda e coleta de logs
Comunicação de incidentes (Resolução CD/ANPD 15/2024)`,
  ],
];

export const EDITAL: Discipline[] = ROWS.map(([nome, fase, grupo, t]) => ({
  nome,
  fase,
  grupo,
  itens: t.split("\n"),
}));
