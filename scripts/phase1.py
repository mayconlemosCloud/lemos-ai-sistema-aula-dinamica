"""Aulas da Fase 1: confere se todo assunto do edital entrou em uma aula e conta questões reais por aula (busca por palavra: aproximado)."""
import json, re, pathlib, subprocess
R = pathlib.Path(__file__).parent.parent
P, D, S, N = "Português", "Proteção de dados e ambiente digital", "Segurança da informação", "Redes e nuvem"
# (código, matéria, aula, assuntos do edital, busca)
AULAS = [
 ("S1", S, "Quem entra e o que pode", [1], r"autentica[çc][ãa]o|\bRBAC\b|menor privil[ée]gio"), ("S2", S, "O crachá de visitante (OAuth)", [3], r"OAuth|OpenID"),
 ("S3", S, "Um login só (SSO e SAML)", [2], r"single sign|\bSSO\b|\bSAML\b"), ("S4", S, "Segundo fator e biometria", [4, 5], r"multifator|m[úu]ltiplos? fator|\bMFA\b|\b2FA\b|biom[ée]tri|FIDO|WebAuthn"),
 ("S5", S, "Programar com segurança e OWASP", [6, 7], r"OWASP|desenvolvimento seguro|\bSDL\b|\bCLASP\b"), ("S6", S, "Contêineres", [8], r"Docker|Kubernetes|cont[êe]iner(es)?\b"),
 ("S7", S, "OSINT e esteganografia", [9, 10], r"\bOSINT\b|esteganograf"), ("S8", S, "Coleta e cadeia de custódia", [11, 12], r"cadeia de cust[óo]dia|evid[êe]ncias? digita"),
 ("S9", S, "ISO 27001 e 27002", [13, 14], r"\b2700[12]\b"), ("S10", S, "CIS e NIST", [15, 16], r"CIS Controls|controles CIS|\bNIST\b"),
 ("N1", N, "Peças e formatos de uma rede", [1, 3], r"topologia|\bswitch|\broteador|\bhubs?\b"), ("N2", N, "Como os dados viajam", [2, 6], r"comuta[çc][ãa]o (de|por)|cliente.servidor|\bP2P\b|peer.to.peer"),
 ("N3", N, "Camadas: OSI e TCP/IP", [4, 5], r"modelo OSI|\bOSI\b|TCP/IP|camada de (rede|transporte|enlace|aplica)"), ("N4", N, "Cabo e sem fio", [7, 8], r"Ethernet|802\.\d|Wi.?Fi|Bluetooth|\bWPA|\bLTE\b|\b5G\b"),
 ("N5", N, "Endereços: IP, ARP e ICMP", [9], r"\bIPv?[46]\b|\bARP\b|ICMP|endere[çc]os? IP|sub.?rede"), ("N6", N, "TCP, UDP e SCTP", [10], r"\bUDP\b|\bSCTP\b|\bTCP\b(?!/IP)"),
 ("N7", N, "Cadeado do site: TLS e HTTPS", [11, 15], r"\bTLS\b|\bSSL\b|\bHTTPS?\b"), ("N8", N, "DNS e DHCP", [13], r"\bDNS\b|\bDHCP\b"),
 ("N9", N, "Arquivos, acesso e e-mail", [14, 16], r"\bS?FTP\b|\bSSH\b|\bSMTP\b|\bIMAP\b|\bPOP3?\b"), ("N10", N, "Rotas e rede TOR", [12, 17], r"\bOSPF\b|\bBGP\b|\bTOR\b|onion"),
 ("N11", N, "Nuvem", [18, 19, 20], r"(computa[çc][ãa]o em )?nuvem|\bIaaS\b|\bPaaS\b|\bSaaS\b"),
 ("P1", P, "Palavras: cada uma no seu papel", [7], r"substantivo|adjetivo|adv[ée]rbio|preposi[çc][ãa]o|classe gramatical|classifica-se como"), ("P2", P, "Orações que se ligam", [8, 9], r"\bora[çc][ãa]o\b|\bora[çc][õo]es\b|subordinad[ao]s?\b|coordenad[ao]s?\b"),
 ("P3", P, "Conectivos e coesão", [4, 5], r"conjun[çc][ãa]o|conectiv|coes[ãa]o|retoma|refere-se|sentido de (adi|caus|concess|condi|conclus|oposi|final)|no entanto|entretanto"), ("P4", P, "Verbos: tempo e modo", [6], r"forma verbal|tempo verbal|subjuntivo|pret[ée]rito|modo indicativo"),
 ("P5", P, "Pontuação", [10], r"v[íi]rgula|ponto e v[íi]rgula|dois.pontos|travess|pontua[çc]"), ("P6", P, "Concordância", [11], r"concord[âa]ncia|flex[ãa]o (de|no) (plural|singular)|flexionad"),
 ("P7", P, "Regência e crase", [12, 13], r"crase|reg[êe]ncia|acento indicativo"), ("P8", P, "Pronomes no lugar certo e ortografia", [14, 3], r"[êe]nclise|pr[óo]clise|[áa]ton|ortogr[áa]f|acentua[çc][ãa]o gr[áa]fica|\bh[íi]fen\b"),
 ("P9", P, "Entender o texto", [1, 2], r"(infere-se|depreende-se|conclui-se|entende-se|deduz-se|de acordo com o texto|segundo o texto|texto (é|classifica|caracteriz)|predominantemente|tipologia|g[êe]nero textual)"),
 ("P10", P, "Reescrita: mudou o sentido?", [15, 16, 17, 18], r"(substitu[íi]d|reescri|sem preju[íi]zo|sentidos? origina|mantid[oa]s? (o|a|os|as) (corre|sentid|coer))"), ("P11", P, "Redação oficial", [19, 20, 21], r"Manual de Reda[çc]|reda[çc][ãa]o oficial|padr[ãa]o of[íi]cio|comunica[çc][õo]es oficiais|vocativo"),
 ("D1", D, "O que é dado pessoal", [1, 2, 3], r"dados? pessoa(l|is)? sens[íi]ve|dado pessoal|anonimiz|pseudonimiz"), ("D2", D, "Princípios da LGPD", [4], r"(LGPD|dados pessoais).*princ[íi]pio|princ[íi]pio.*(LGPD|dados pessoais)"),
 ("D3", D, "Quando pode usar os dados", [5], r"consentimento|leg[íi]timo interesse|bases? lega"), ("D4", D, "Direitos do titular", [6], r"titular.*(direito|acesso|corre[çc]|elimina|portabil)|portabilidade dos dados"),
 ("D5", D, "Quem responde: controlador, operador, encarregado", [7, 8], r"\bcontrolador(es)?\b.*(dado|LGPD|operador|tratamento)|\bencarregado\b.*(dado|LGPD|tratamento)"), ("D6", D, "Segurança e aviso de incidente", [9], r"incidentes? de seguran[çc]a.*(ANPD|titular|dados)|boas pr[áa]ticas.*dados pessoais"),
 ("D7", D, "Dados no governo e fora do país", [12, 10], r"transfer[êe]ncia internacional|poder p[úu]blico.*dados pessoais|dados pessoais.*poder p[úu]blico"), ("D8", D, "ANPD: o que faz e como pune", [28, 29, 11], r"\bANPD\b|Autoridade Nacional de Prote"),
 ("D9", D, "Crianças na internet: a base", [13, 14, 15, 16], r"ECA Digital|15\.211|dados.*crian[çc]as|melhor interesse"), ("D10", D, "Ferramentas de proteção", [17, 18, 19, 20], r"aferi[çc][ãa]o de idade|supervis[ãa]o parental|perfilamento|caixas? de recompensa"),
 ("D11", D, "Jogos, denúncia e punição", [21, 22, 23], r"(publicidade|jogos).*(ambiente digital|crian[çc]as)"), ("D12", D, "Marco Civil da Internet", [24, 25], r"Marco Civil|12\.965"), ("D13", D, "Quando a plataforma responde", [26, 27], r"provedor.*(terceiros|respons)|plataformas? digita.*respons"),
]
# o Node lê o TypeScript direto (tira os tipos); o edital não importa nada além de tipos
SYLLABUS = R / "frontend/src/content/syllabus.ts"
JS = "import(require('url').pathToFileURL(process.argv[1])).then(m => console.log(JSON.stringify(m.EDITAL)))"
ED = json.loads(subprocess.run(["node", "-e", JS, str(SYLLABUS)], capture_output=True, encoding="utf8", check=True).stdout)
for d in ED:
    if d["fase"] != 1: continue
    usa = sorted(x for a in AULAS if a[1] == d["nome"] for x in a[3])
    assert usa == list(range(1, len(d["itens"]) + 1)), (d["nome"], usa)
    print(d["nome"], len(usa), "assuntos,", sum(a[1] == d["nome"] for a in AULAS), "aulas: completo")
itens, conc = {}, 0
for i in range(3):
    for p in json.loads((R / f"backend/app/data/questions/parte{i}.json").read_text(encoding="utf8")):
        if "erro" in p: continue
        for q in p["questoes"]:
            if q["gab"] in "CE": itens.setdefault(re.sub(r"\W+", "", q["item"]).lower()[:120], (q["item"], p["url"]))
print(len(itens), "itens diferentes")
for c, m, n, a, rx in AULAS:
    s = [v for v in itens.values() if re.search(rx, v[0], re.I)]
    print(f"{c:4}{n:48}{len(s):5} itens {len({u for _, u in s}):4} concursos")
