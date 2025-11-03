import re
from collections import defaultdict

def compute_fan_in_out(code: str):
    """
    Estimates fan-in/out per function using a simple regex method.
    Note: This is a rough estimation.
    """
    try:
        functions = re.findall(r'function\s+([A-Za-z_][A-Za-z0-9_]*)', code)
        calls = re.findall(r'([A-Za-z_][A-Za-z0-9_]*)\s*\(', code)
    except Exception:
        return {}

    call_counts = defaultdict(int)
    for c in calls:
        call_counts[c] += 1

    info_flow = {}
    for func in functions:
        fan_in = call_counts.get(func, 0)
        fan_out = sum(1 for c in calls if c != func)
        info_flow[func] = (fan_in * fan_out) ** 2
    return info_flow

