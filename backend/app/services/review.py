"""O que acontece quando ele termina uma aula ou revisão: quando perguntar de novo e se o assunto está Estudado ou Sabido.
Só contas: não conhece banco, tela nem IA."""
from datetime import date, timedelta

ESPERA = (7, 21, 45)   # dias até a próxima revisão, depois de 1, 2 e 3 ou mais revisões certas
ESTUDEI, SEI = 1, 2


def days_after(hoje, dias):
    return (date.fromisoformat(hoje) + timedelta(dias)).isoformat()


def conclude(eu, modo, erros, hoje):
    """eu: { p: passo em que parou, r: respostas do meio da aula, feito, rev: dia da próxima revisão, n: revisões certas seguidas }.
    Volta (eu novo, situação, dias até a próxima revisão quando ela mudou)."""
    if modo == "erros":   # rever só o que errou não mexe nas revisões
        return eu, "erros", None
    eu = {k: v for k, v in eu.items() if k not in ("p", "r")}
    if modo == "aula":
        if not eu.get("feito"):
            eu |= {"feito": hoje, "rev": days_after(hoje, 1), "n": 0}
        return eu, "refez" if eu.get("n") else "estudou", None
    if not eu.get("rev") or eu["rev"] > hoje:   # antes do dia não prova que ficou na memória
        return eu, "cedo", None
    if erros:
        return eu | {"n": 0, "rev": days_after(hoje, 1)}, "nao_firmou", 1
    n = (eu.get("n") or 0) + 1
    dias = ESPERA[min(n, len(ESPERA)) - 1]
    return eu | {"n": n, "rev": days_after(hoje, dias)}, "firmou", dias


def mark(situacao, marca):
    """A marca do assunto no edital depois disso. marca: a de agora, ou nada."""
    return {"estudou": marca or ESTUDEI, "refez": marca or ESTUDEI, "firmou": SEI, "nao_firmou": ESTUDEI}.get(situacao, marca)
