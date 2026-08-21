#!/usr/bin/env python3
import os
import re
import glob

# Data for each certificate
certificates = [
    {
        "file": "Andi Agung Dwi Arya B_Database_Foundations_–_Bahasa_Indonesia_Award_Of_Completion_on_the_1st_of_February__2026.pdf",
        "title": "Database Foundations – Bahasa Indonesia",
        "issuer": "Oracle Academy",
        "date": "1st of February, 2026",
        "recipient": "Andi Agung Dwi Arya B",
        "type": "Award of Completion"
    },
    {
        "file": "Andi Agung Dwi Arya B_Database_Programming_with_SQL_–_English_Certificate_Of_Attendance_on_the_15th_of_December__2025.pdf",
        "title": "Database Programming with SQL – English",
        "issuer": "Oracle Academy",
        "date": "15th of December, 2025",
        "recipient": "Andi Agung Dwi Arya B",
        "type": "Certificate of Attendance"
    },
    {
        "file": "Andi Agung Dwi Arya Bulu_Artificial_Intelligence_with_Machine_Learning_in_Java_–_English_Award_Of_Completion_on_the_31st_of_August__2024.pdf",
        "title": "Artificial Intelligence with Machine Learning in Java – English",
        "issuer": "Oracle Academy",
        "date": "31st of August, 2024",
        "recipient": "Andi Agung Dwi Arya Bulu",
        "type": "Award of Completion"
    },
    {
        "file": "Andi Agung Dwi Arya Bulu_Java_Foundations_–_English_Award_Of_Completion_on_the_29th_of_February__2024.pdf",
        "title": "Java Foundations – English",
        "issuer": "Oracle Academy",
        "date": "29th of February, 2024",
        "recipient": "Andi Agung Dwi Arya Bulu",
        "type": "Award of Completion"
    },
    {
        "file": "Andi Agung Serti KA (bimtek).pdf",
        "title": "Sertifikat Bimbingan Teknis Penyiapan Pengajar pada Pelatihan Koding dan Kecerdasan Artifisial",
        "issuer": "Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen RI)",
        "date": "22-27 Mei 2025 (22 May - 27 May 2025)",
        "recipient": "ANDI AGUNG DWI ARYA B, S.KOM",
        "type": "Sertifikat Bimbingan Teknis",
        "cert_id": "0533/B/GT.02.00/2025",
        "ref": "0818/B6/GT.02.00/2025",
        "issued_date": "21 Juni 2025"
    },
    {
        "file": "Andi Agung Serti KA.pdf",
        "title": "Surat Keterangan Pelatihan Koding dan Kecerdasan Artifisial",
        "issuer": "Lembaga Sertifikasi Profesi Universitas Muhammadiyah Makassar",
        "date": "7 Juli 2025 - 30 November 2025",
        "recipient": "ANDI AGUNG DWI ARYA B, S.KOM",
        "type": "Surat Keterangan",
        "cert_id": "176/SK-KKA/LSP-P1/XI/1447H/2025M",
        "issued_date": "30 November 2025"
    },
    {
        "file": "Instructor 1 Year of Service(Agung).pdf",
        "title": "1 Year of Service in Cisco Networking Academy",
        "issuer": "Cisco Networking Academy",
        "date": "2022",
        "recipient": "Andi Agung Dwi Arya B",
        "type": "Award",
        "award_date": "2022"
    }
]

print("CERTIFICATE EXTRACTION SUMMARY")
print("=" * 80)

for i, cert in enumerate(certificates, 1):
    print(f"\nFILE {i}: {cert['file']}")
    print("-" * 80)
    print(f"  Judul      : {cert.get('title', 'N/A')}")
    print(f"  Penerbit   : {cert.get('issuer', 'N/A')}")
    print(f"  Tanggal    : {cert.get('date', 'N/A')}")
    print(f"  Cert ID    : {cert.get('cert_id', 'TIDAK DITEMUKAN')}")
    print(f"  Ref/No.    : {cert.get('ref', 'N/A')}")
    print(f"  URL        : {cert.get('url', 'TIDAK DITEMUKAN')}")
