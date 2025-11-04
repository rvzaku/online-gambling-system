import os
from common import get_js_files, extract_tokens, classify_tokens
from halstead import halstead_metrics
from information_flow import compute_fan_in_out
from live_variables import compute_live_vars

def analyze_project(directories):
    all_ops, all_oprs = [], []
    total_live_vars = 0
    total_avg_live_metric = 0
    info_flow_values = []
    fan_in_values = []
    fan_out_values = []
    file_count = 0

    for d in directories:
        files = get_js_files(d)
        if not files:
            print(f"ℹ️ No source files found in {d}")
            continue

        for file in files:
            file_count += 1
            try:
                with open(file, 'r', encoding='utf-8', errors='ignore') as f:
                    code = f.read()
                tokens = extract_tokens(file)
                ops, oprs = classify_tokens(tokens)
                all_ops.extend(ops)
                all_oprs.extend(oprs)

                lv, avg_lv = compute_live_vars(code)
                total_live_vars += lv
                total_avg_live_metric += avg_lv

                result = compute_fan_in_out(code)
                if result.get('info_flow'):
                    info_flow_values.extend(result['info_flow'].values())
                if result.get('fan_in'):
                    fan_in_values.extend(result['fan_in'].values())
                if result.get('fan_out'):
                    fan_out_values.extend(result['fan_out'].values())
            except Exception as e:
                print(f"⚠️ Could not analyze {file}: {e}")

    if file_count == 0:
        print("⚠️ No valid files found to analyze.")
        return None

    hal = halstead_metrics(all_ops, all_oprs)
    if not hal:
        return None

    avg_info_flow = sum(info_flow_values) / max(1, len(info_flow_values))
    avg_live_vars_per_file = total_avg_live_metric / max(1, file_count)
    
    total_fan_in = sum(fan_in_values)
    total_fan_out = sum(fan_out_values)
    avg_fan_in = sum(fan_in_values) / max(1, len(fan_in_values)) if fan_in_values else 0
    avg_fan_out = sum(fan_out_values) / max(1, len(fan_out_values)) if fan_out_values else 0

    hal.update({
        "AvgInformationFlow": avg_info_flow,
        "TotalFanIn": total_fan_in,
        "TotalFanOut": total_fan_out,
        "AvgFanIn": avg_fan_in,
        "AvgFanOut": avg_fan_out,
        "TotalLiveVariables": total_live_vars,
        "AvgLiveVariablesPerFile": avg_live_vars_per_file,
    })
    return hal

if __name__ == "__main__":
    root_dirs = [os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src'))]
    valid_dirs = [d for d in root_dirs if os.path.isdir(d)]

    if not valid_dirs:
        print(f"❌ Error: None of the specified directories exist: {root_dirs}")
        print("Please ensure the frontend app exists and re-run.")
    else:
        print(f"🔍 Analyzing project for metrics in: {valid_dirs}\n")
        metrics = analyze_project(valid_dirs)
        if metrics:
            print("📊 Software Quality Metrics\n")
            
            # Halstead Complexity Metrics
            halstead_keys = ['n1', 'n2', 'N1', 'N2', 'Vocabulary', 'ProgramLength', 'Volume', 'Difficulty', 'Effort', 'BasicInformation']
            print("1. Halstead Complexity Metrics:")
            for k in halstead_keys:
                if k in metrics:
                    v = metrics[k]
                    print(f"   {k:25s}: {v:.2f}" if isinstance(v, float) else f"   {k:25s}: {v}")
            print()
            
            # Information Flow Metrics
            info_flow_keys = ['AvgInformationFlow', 'TotalFanIn', 'TotalFanOut', 'AvgFanIn', 'AvgFanOut']
            print("2. Information Flow Metrics:")
            for k in info_flow_keys:
                if k in metrics:
                    v = metrics[k]
                    print(f"   {k:25s}: {v:.2f}" if isinstance(v, float) else f"   {k:25s}: {v}")
            print()
            
            # Live Variable Metrics
            live_vars_keys = ['TotalLiveVariables', 'AvgLiveVariablesPerFile']
            print("3. Live Variable Metrics:")
            for k in live_vars_keys:
                if k in metrics:
                    v = metrics[k]
                    print(f"   {k:25s}: {v:.2f}" if isinstance(v, float) else f"   {k:25s}: {v}")
        else:
            print("⚠️ Analysis finished, but no metrics were calculated.")


