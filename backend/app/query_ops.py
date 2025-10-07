from typing import Tuple, Optional

def parse_op(value: Optional[str]) -> Tuple[str, Optional[float]]:
    if value is None or value == "":
        return "none", None
    value = value.strip()
    for op in ("<=", ">=", "<", ">", "="):
        if value.startswith(op):
            try:
                return op, float(value[len(op):].strip())
            except ValueError:
                return "none", None
    try:
        return "=", float(value)
    except ValueError:
        return "none", None
