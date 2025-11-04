import re
from collections import defaultdict

def compute_fan_in_out(code: str):
    """
    Estimates fan-in/out per function using a simple regex method.
    Returns dict with 'info_flow', 'fan_in', 'fan_out' per function.
    Note: This is a rough estimation.
    """
    try:
        # Match function declarations, arrow functions, and React components
        func_patterns = [
            r'function\s+([A-Za-z_][A-Za-z0-9_]*)',
            r'const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*\([^)]*\)\s*=>',
            r'export\s+(?:default\s+)?function\s+([A-Za-z_][A-Za-z0-9_]*)',
            r'export\s+(?:default\s+)?(?:const\s+)?([A-Z][A-Za-z0-9_]*)\s*=\s*\([^)]*\)\s*=>',
        ]
        functions = []
        for pattern in func_patterns:
            functions.extend(re.findall(pattern, code))
        calls = re.findall(r'([A-Za-z_][A-Za-z0-9_]*)\s*\(', code)
    except Exception:
        return {'info_flow': {}, 'fan_in': {}, 'fan_out': {}}

    call_counts = defaultdict(int)
    for c in calls:
        call_counts[c] += 1

    info_flow = {}
    fan_in_dict = {}
    fan_out_dict = {}
    
    for func in functions:
        fan_in = call_counts.get(func, 0)
        fan_out = sum(1 for c in calls if c != func)
        fan_in_dict[func] = fan_in
        fan_out_dict[func] = fan_out
        info_flow[func] = (fan_in * fan_out) ** 2
    
    return {
        'info_flow': info_flow,
        'fan_in': fan_in_dict,
        'fan_out': fan_out_dict
    }


