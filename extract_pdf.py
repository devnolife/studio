#!/usr/bin/env python3
import os
import glob

# Try different PDF libraries
try:
    try:
        import pdfplumber
        PDF_LIB = 'pdfplumber'
        print("Using pdfplumber")
    except ImportError:
        try:
            from pypdf import PdfReader
            PDF_LIB = 'pypdf'
            print("Using pypdf")
        except ImportError:
            try:
                import PyPDF2
                PDF_LIB = 'PyPDF2'
                print("Using PyPDF2")
            except ImportError:
                PDF_LIB = None
                print("WARNING: No PDF library found")
except Exception as e:
    PDF_LIB = None
    print(f"Error checking libraries: {e}")

if PDF_LIB:
    sertifikat_dir = r"D:\devnolife\tools-ai-data\studio\sertifikat"
    pdf_files = sorted(glob.glob(os.path.join(sertifikat_dir, "*.pdf")))
    
    print(f"\nFound {len(pdf_files)} PDF files:")
    
    for i, pdf_file in enumerate(pdf_files, 1):
        filename = os.path.basename(pdf_file)
        print(f"\n{'='*80}")
        print(f"FILE {i}: {filename}")
        print(f"{'='*80}")
        
        try:
            if PDF_LIB == 'pdfplumber':
                with pdfplumber.open(pdf_file) as pdf:
                    text = ""
                    for page in pdf.pages:
                        text += page.extract_text() + "\n"
                    # Print first 1500 chars
                    print(text[:1500])
                    if len(text) > 1500:
                        print(f"\n... (truncated, total {len(text)} chars) ...")
            
            elif PDF_LIB == 'pypdf':
                from pypdf import PdfReader
                reader = PdfReader(pdf_file)
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                print(text[:1500])
                if len(text) > 1500:
                    print(f"\n... (truncated, total {len(text)} chars) ...")
            
            elif PDF_LIB == 'PyPDF2':
                import PyPDF2
                with open(pdf_file, 'rb') as f:
                    reader = PyPDF2.PdfReader(f)
                    text = ""
                    for page in reader.pages:
                        text += page.extract_text() + "\n"
                    print(text[:1500])
                    if len(text) > 1500:
                        print(f"\n... (truncated, total {len(text)} chars) ...")
        
        except Exception as e:
            print(f"Error processing {filename}: {e}")
else:
    print("No PDF library available. Cannot process PDFs.")
