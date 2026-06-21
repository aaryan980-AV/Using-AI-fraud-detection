import pandas as pd
import numpy as np
import json
import os

def analyze():
    csv_path = "backend/dataset/DataSet.csv"
    if not os.path.exists(csv_path):
        print(f"Dataset not found at {csv_path}")
        return

    print("Reading CSV...")
    df = pd.read_csv(csv_path)
    
    summary = []
    summary.append("=== DATASET SUMMARY ===")
    summary.append(f"Shape: {df.shape[0]} rows, {df.shape[1]} columns")
    
    # Missing values
    missing_counts = df.isnull().sum()
    total_missing = missing_counts.sum()
    summary.append(f"Total missing values: {total_missing}")
    
    cols_with_missing = missing_counts[missing_counts > 0]
    if len(cols_with_missing) > 0:
        summary.append("\nColumns with missing values:")
        for col, val in cols_with_missing.items():
            summary.append(f"  {col}: {val} missing ({val/len(df)*100:.2f}%)")
    else:
        summary.append("\nNo columns have missing values.")

    # Data types
    summary.append("\nColumn Data Types:")
    dtype_counts = df.dtypes.value_counts()
    for dtype, count in dtype_counts.items():
        summary.append(f"  {dtype}: {count} columns")
        
    # List all columns
    summary.append("\nAll Columns:")
    summary.append(str(df.columns.tolist()))
    
    # Look for a class/label column
    label_cols = [c for c in df.columns if any(x in c.lower() for x in ['class', 'label', 'fraud', 'target', 'is_fraud', 'anomaly', 'type'])]
    summary.append(f"\nPotential label columns: {label_cols}")
    
    for col in label_cols:
        summary.append(f"\nValue counts for '{col}':")
        vc = df[col].value_counts(dropna=False)
        for val, count in vc.items():
            summary.append(f"  {val}: {count} ({count/len(df)*100:.2f}%)")
            
    # Sample row
    summary.append("\nFirst 2 rows:")
    summary.append(json.dumps(df.head(2).to_dict(orient='records'), indent=2, default=str))
    
    # Save summary
    output_path = "backend/dataset/summary.txt"
    with open(output_path, "w", encoding="utf-8") as f:
        f.write("\n".join(summary))
    print(f"Summary written to {output_path}")

if __name__ == "__main__":
    analyze()
