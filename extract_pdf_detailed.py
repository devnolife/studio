#!/usr/bin/env python3
import os
import glob
import pdfplumber

sertifikat_dir = r"D:\devnolife\tools-ai-data\studio\sertifikat"
pdf_files = sorted(glob.glob(os.path.join(sertifikat_dir, "*.pdf")))

print("DETAILED PDF METADATA EXTRACTION")
print("=" * 80)

for i, pdf_file in enumerate(pdf_files, 1):
    filename = os.path.basename(pdf_file)
    print(f"\n{'='*80}")
    print(f"FILE {i}: {filename}")
    print(f"{'='*80}")
    
    try:
        with pdfplumber.open(pdf_file) as pdf:
            # Print metadata
            print(f"Number of pages: {len(pdf.pages)}")
            print(f"Metadata: {pdf.metadata}")
            
            # Extract ALL text from all pages
            print(f"\nFULL TEXT CONTENT:")
            print("-" * 80)
            for page_num, page in enumerate(pdf.pages, 1):
                print(f"\n--- PAGE {page_num} ---")
                text = page.extract_text()
                print(text)
    
    except Exception as e:
        print(f"Error: {e}")

print("\n\nEND OF EXTRACTION")
