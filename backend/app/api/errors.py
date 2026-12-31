from fastapi.responses import JSONResponse

from ..services.errors import AiFailure, Refusal

STATUS = {Refusal: 409, AiFailure: 503}


def reply(request, error):
    return JSONResponse({"detail": str(error)}, STATUS[type(error)])


def register(app):
    for kind in STATUS:
        app.add_exception_handler(kind, reply)
