import type { Answer } from "./types";

/* questões escritas para o treino, a partir da lei, quando não há questão da banca sobre o assunto: [frase, C ou E] */
export const TREINO: Record<string, [frase: string, gabarito: Answer]> = {
  t_doisprazo: [
    "O controlador tem três dias úteis para comunicar à ANPD um incidente que possa causar dano relevante, mas não há prazo definido para comunicar os titulares afetados.",
    "E",
  ],
  t_provavel: [
    "O ECA Digital aplica-se somente a produtos e serviços criados especialmente para crianças e adolescentes, com sede no Brasil.",
    "E",
  ],
  t_melhor: [
    "O melhor interesse da criança e do adolescente, no ambiente digital, resume-se a impedir o seu acesso à internet.",
    "E",
  ],
  t_condicao: [
    "É permitido ao controlador condicionar a participação de crianças em jogos ao fornecimento de dados pessoais que não sejam necessários à atividade.",
    "E",
  ],
  t_padrao: [
    "Pelo ECA Digital, o serviço pode iniciar com a configuração menos protetiva, desde que os pais possam ativar a proteção depois.",
    "E",
  ],
  t_perfil: [
    "Perfilamento é o tratamento de dados pessoais, automatizado ou não, destinado a classificar uma pessoa em grupo ou perfil para fazer inferências sobre aspectos como comportamento e preferências.",
    "C",
  ],
  t_compulsivo: [
    "A oferta de recompensas pelo tempo de uso é considerada mecanismo de incentivo ao uso excessivo, problemático ou compulsivo.",
    "C",
  ],
  t_loot: [
    "Caixas de recompensa são permitidas em jogos eletrônicos direcionados a crianças, desde que o jogo avise que os itens são aleatórios.",
    "E",
  ],
  t_loja: [
    "Se os pais não se manifestarem sobre o pedido de download feito pela criança, a autorização é presumida.",
    "E",
  ],
  t_parada: [
    "A ocultação de pontos naturais de parada é um dos mecanismos de incentivo ao uso excessivo que os fornecedores devem evitar.",
    "C",
  ],
  t_autodecl: [
    "Para liberar conteúdo proibido a menores de dezoito anos, é suficiente que o usuário declare a própria idade.",
    "E",
  ],
  t_afericao: [
    "A verificação de idade é um procedimento específico de aferição de idade, com alto grau de confiabilidade.",
    "C",
  ],
  t_perfilidade: [
    "Os dados coletados para verificar a idade de adolescentes podem ser reaproveitados para direcionar publicidade a eles.",
    "E",
  ],
  t_guardar: [
    "O fornecedor deve armazenar a cópia do documento usado na aferição de idade para apresentá-la à ANPD quando solicitado.",
    "E",
  ],
  t_desativar: [
    "É vedado ao fornecedor projetar interfaces com o objetivo ou o efeito de enfraquecer as ferramentas de supervisão parental.",
    "C",
  ],
  t_sinal: [
    "O sinal de idade enviado pela loja de aplicativos deve conter o nome e a data de nascimento exata do usuário.",
    "E",
  ],
  t_conta16: [
    "Os provedores devem garantir que as contas de crianças e de adolescentes de até dezesseis anos de idade estejam vinculadas à conta de um dos responsáveis legais.",
    "C",
  ],
  t_emocao: [
    "É permitido o uso de análise emocional para direcionar publicidade comercial a adolescentes, desde que eles sejam informados.",
    "E",
  ],
  t_multaeca: ["No ECA Digital, a multa simples é limitada a 2% do faturamento do grupo econômico no Brasil.", "E"],
  t_ordem: [
    "A retirada de conteúdo que viola direitos de crianças e adolescentes depende de ordem judicial específica, mesmo quando a vítima comunica o fato ao fornecedor.",
    "E",
  ],
  t_relatorio: [
    "O provedor com mais de um milhão de usuários crianças e adolescentes registrados no Brasil deve publicar relatórios a cada dois anos.",
    "E",
  ],
  t_quempune: [
    "Cabe à ANPD aplicar todas as sanções do ECA Digital, inclusive a suspensão temporária e a proibição das atividades.",
    "E",
  ],
  t_duashoras: [
    "O provedor tem até quarenta e oito horas, contadas da notificação da vítima, para tornar indisponível conteúdo íntimo divulgado sem autorização.",
    "E",
  ],
  t_honra: [
    "Segundo a tese do STF, em caso de crime contra a honra, a responsabilização civil do provedor depende de ordem judicial, embora ele possa remover o conteúdo após notificação extrajudicial.",
    "C",
  ],
  t_anuncio: [
    "Segundo o STF, no caso de anúncios pagos com conteúdo ilícito, o provedor só pode ser responsabilizado depois de notificado.",
    "E",
  ],
  t_isolado: [
    "A existência de um único conteúdo ilícito publicado por terceiro caracteriza, por si só, falha sistêmica do provedor.",
    "E",
  ],
  t_osleg: ["A obtenção de informações por meio da invasão de uma caixa de e-mails é uma técnica de OSINT.", "E"],
  t_osinvasao: [
    "OSINT é uma técnica usada somente por atacantes, sem utilidade para a defesa de uma organização.",
    "E",
  ],
  t_estegcripto: [
    "A criptografia oculta a existência da mensagem, enquanto a esteganografia apenas torna o conteúdo ilegível.",
    "E",
  ],
  t_osverifica: ["Por serem públicas, as informações obtidas em fontes abertas dispensam verificação.", "E"],
  t_blue: ["O Bluetooth é uma tecnologia de longo alcance que cobre cidades inteiras por meio de células.", "E"],
  t_sctp: [
    "O SCTP é um protocolo sem conexão e sem garantia de entrega, que transporta um único fluxo por vez.",
    "E",
  ],
  t_tornos: [
    "Na rede Tor, cada nó do circuito conhece, ao mesmo tempo, a identidade do usuário e o destino final da comunicação.",
    "E",
  ],
  t_soar: [
    "O SIEM é a ferramenta que executa roteiros automáticos de resposta, enquanto o SOAR apenas reúne e exibe os logs.",
    "E",
  ],
  t_dmarc: [
    "O DMARC permite ao dono do domínio indicar o que o destinatário deve fazer com mensagens que não passem nas verificações de SPF e DKIM, como colocá-las em quarentena ou rejeitá-las.",
    "C",
  ],
  t_pingmorte: [
    "O ping da morte consiste em enviar milhares de pacotes ICMP pequenos e válidos, até esgotar a banda da vítima.",
    "E",
  ],
  t_macflood: [
    "No MAC flooding, o atacante responde às consultas ARP com o endereço de outra máquina, para que a tabela ARP do computador da vítima fique errada.",
    "E",
  ],
  t_bofcanario: [
    "O canário é um valor posto na pilha para que o programa perceba que ela foi sobrescrita antes de usar o endereço de retorno.",
    "C",
  ],
  t_bofdisp: ["A única consequência possível de um buffer overflow é a interrupção do programa.", "E"],
  t_aptapt: ["O objetivo principal de um APT é ser percebido logo, para causar pânico na organização atacada.", "E"],
  t_attcktatica: [
    "No MITRE ATT&CK, a tática descreve como o atacante age, e a técnica descreve o objetivo que ele quer alcançar.",
    "E",
  ],
  t_eixos4: [
    "São eixos temáticos da E-Ciber: proteção e conscientização do cidadão e da sociedade; segurança e resiliência dos serviços essenciais e das infraestruturas críticas; cooperação e integração entre órgãos e entidades, públicas e privadas; e soberania nacional e governança.",
    "C",
  ],
  t_ciberdef: ["Para a E-Ciber, a ciberdefesa é um conjunto de ações coordenadas pelo Ministério da Defesa.", "C"],
  t_pncinstr: [
    "São instrumentos da PNCiber a Estratégia Nacional de Cibersegurança e o Comitê Nacional de Cibersegurança.",
    "E",
  ],
  t_cncpres: [
    "O Comitê Nacional de Cibersegurança é presidido pelo representante do Ministério da Justiça e Segurança Pública.",
    "E",
  ],
  t_ecibereixo: [
    "As ações estratégicas que implementam os eixos da E-Ciber são detalhadas no regimento interno do Comitê Nacional de Cibersegurança.",
    "E",
  ],
  t_pnsigsi: [
    "Cabe à Secretaria de Governo Digital coordenar as ações do Governo federal relativas à Política Nacional de Segurança da Informação.",
    "E",
  ],
  t_pnsiinstr: [
    "São instrumentos da PNSI apenas a Estratégia Nacional e o Plano Nacional de Segurança da Informação.",
    "E",
  ],
  t_ppsigov: ["O encarregado pelo tratamento de dados pessoais não integra a estrutura de governança do PPSI.", "E"],
  t_ppsiciclo: [
    "A execução do framework do PPSI começa pelo planejamento, seguido do diagnóstico e da análise de lacunas.",
    "E",
  ],
  /*treino*/
};
