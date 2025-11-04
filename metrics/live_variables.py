import re

def compute_live_vars(code: str):
    """
    Estimates live variables using a simple regex method.
    """
    try:
        vars_declared = re.findall(r'\b(?:let|const|var)\s+([A-Za-z_][A-Za-z0-9_]*)', code)
        vars_used = re.findall(r'\b([A-Za-z_][A-Za-z0-9_]*)\b', code)
    except Exception:
        return 0, 0
    unique_vars = set(vars_declared)
    live_vars = len(unique_vars)
    avg_live = len(vars_used) / max(1, len(unique_vars))
    return live_vars, avg_live



