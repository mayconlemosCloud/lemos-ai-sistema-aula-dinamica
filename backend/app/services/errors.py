"""Erros com mensagem pronta para mostrar na tela."""


class Refusal(Exception):
    """O pedido não faz sentido agora."""


class AiFailure(Exception):
    """A IA não respondeu como devia."""
