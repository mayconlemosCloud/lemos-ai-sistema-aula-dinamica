import time
from datetime import date


def today():
    return date.today().isoformat()


def now_ms():
    return int(time.time() * 1000)
