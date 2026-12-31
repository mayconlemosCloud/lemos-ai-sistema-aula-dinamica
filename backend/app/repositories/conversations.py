from ..core import clock, database


def find(id):
    rows = database.query("select * from conversas where id = ?", id)
    return rows[0] if rows else None


def messages(conversation_id):
    return database.query("select autor, texto, dica from mensagens where conversa_id = ? order by id", conversation_id)


def save_turn(conversa, pergunta, conceito, momento, errou, texto, volta, dica, chamada, entendeu):
    """O que o aluno disse e o que o professor respondeu, juntos ou nada. Sem conversa, abre uma. Volta o número dela."""
    now = clock.now_ms()
    with database.transaction() as con:
        if not conversa:
            conversa = con.execute("""insert into conversas (pergunta_id, conceito_id, momento, resposta_id, aberta_em)
                                      values (?, ?, ?, ?, ?)""", (pergunta, conceito, momento, errou, now)).lastrowid
        con.execute("insert into mensagens (conversa_id, autor, texto, quando) values (?, 'aluno', ?, ?)", (conversa, texto, now))
        con.execute("""insert into mensagens (conversa_id, autor, texto, dica, chamada_id, quando)
                       values (?, 'professor', ?, ?, ?, ?)""", (conversa, volta, dica, chamada, now))
        if entendeu:
            con.execute("update conversas set entendeu = 1, fechada_em = ? where id = ?", (now, conversa))
    return conversa


def said_by_concept():
    """O que ele escreveu nas últimas conversas, por conceito, do mais novo para o mais antigo."""
    said = {}
    for m in database.query("""select c.conceito_id, m.texto from mensagens m join conversas c on c.id = m.conversa_id
                               where m.autor = 'aluno' order by m.id desc limit 60"""):
        said.setdefault(m["conceito_id"], []).append(m["texto"])
    return said
