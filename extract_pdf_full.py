#!/usr/bin/env python3
import os
import glob
import pdfplumber

sertifikat_dir = r"D:\devnolife\tools-ai-data\studio\sertifikat"
pdf_files = sorted(glob.glob(os.path.join(sertifikat_dir, "*.pdf")))

output_dir = r"D:\devnolife\tools-ai-data\studio\.firecrawl"
os.makedirs(output_dir, exist_ok=True)

print(f"Found {len(pdf_files)} PDF files:\n")

for i, pdf_file in enumerate(pdf_files, 1):
    filename = os.path.basename(pdf_file)
    print(f"\n{'='*80}")
    print(f"FILE {i}: {filename}")
    print(f"{'='*80}\n")
    
    try:
        with pdfplumber.open(pdf_file) as pdf:
            text = ""
            for page_num, page in enumerate(pdf.pages):
                page_text = page.extract_text() or ""
                text += page_text + "\n"
            
            # Also save to file
            output_file = os.path.join(output_dir, f"pdf_full_{i}.txt")
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(text)
            
            print(f"Total text length: {len(text)} characters")
            print(f"Saved to: {output_file}")
            print(f"\nFirst 2000 characters:")
            print(text[:2000])
            if len(text) > 2000:
                print(f"\n... (content continues) ...\n")
                print(f"Last 500 characters:")
                print(text[-500:])
    
    except Exception as e:
        print(f"Error processing {filename}: {e}")

print("\n\nAll PDFs processed successfully!")
