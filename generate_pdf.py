#!/usr/bin/env python3
import os
import re
import subprocess
import markdown

REPORT_MD = "/Users/harshmehrotra/EPICS/ScamPatrol_EPICS_Phase1_Report.md"
HTML_OUT = "/Users/harshmehrotra/EPICS/ScamPatrol_EPICS_Phase1_Report.html"
PDF_OUT = "/Users/harshmehrotra/EPICS/ScamPatrol_EPICS_Phase1_Report.pdf"

def build_html():
    with open(REPORT_MD, "r", encoding="utf-8") as f:
        content = f.read()

    # Pre-process markdown for academic layout
    # 1. Identify major section headings to inject page break classes
    # Cover page ends before Bonafide Certificate
    # Chapters start with "## Chapter" or "# Chapter" or "## Bonafide Certificate", etc.

    # Convert with markdown library
    md = markdown.Markdown(extensions=['tables', 'fenced_code', 'toc', 'sane_lists', 'def_list'])
    html_body = md.convert(content)

    # Post-process HTML to add page breaks and section styling
    # Add page-break class before specific headers
    page_break_targets = [
        "<h2>Bonafide Certificate</h2>",
        "<h2>Declaration of Originality</h2>",
        "<h2>Acknowledgement</h2>",
        "<h2>Abstract</h2>",
        "<h2>Table of Contents</h2>",
        "<h2>List of Figures</h2>",
        "<h2>List of Tables</h2>",
        "<h2>Chapter 1",
        "<h2>Chapter 2",
        "<h2>Chapter 3",
        "<h2>Chapter 4",
        "<h2>Chapter 5",
        "<h2>Chapter 6",
        "<h2>Chapter 7",
        "<h2>Chapter 8",
        "<h3>Member 1:",
        "<h3>Member 2:",
        "<h3>Member 3:",
        "<h3>Member 4:",
        "<h3>Member 5:",
        "<h3>Member 6:"
    ]

    for target in page_break_targets:
        if target.startswith("<h2>Chapter") or target.startswith("<h2>Table") or target.startswith("<h2>Bonafide"):
            replacement = f'<div class="page-break"></div>\n{target}'
        elif target.startswith("<h3>Member"):
            replacement = f'<div class="page-break biodata-break"></div>\n{target}'
        else:
            replacement = f'<div class="page-break"></div>\n{target}'
        html_body = html_body.replace(target, replacement)

    # Cover page wrap
    cover_marker = '<div class="page-break"></div>\n<h2>Bonafide Certificate</h2>'
    if cover_marker in html_body:
        parts = html_body.split(cover_marker, 1)
        html_body = f'<div class="cover-page">{parts[0]}</div>\n<div class="page-break"></div>\n<h2>Bonafide Certificate</h2>\n{parts[1]}'

    css = """
    @page {
        size: A4 portrait;
        margin: 22mm 20mm 22mm 22mm;
        @bottom-right {
            content: counter(page);
            font-family: "Times New Roman", Times, serif;
            font-size: 10pt;
        }
    }

    @media print {
        body {
            font-size: 11pt;
            line-height: 1.5;
            color: #111;
            background: #fff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        .page-break {
            page-break-before: always;
            break-before: page;
        }
        .cover-page {
            page-break-after: always;
            break-after: page;
            text-align: center;
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-height: 90vh;
        }
        .cover-page h1 {
            font-size: 18pt;
            line-height: 1.3;
            margin-top: 20px;
            margin-bottom: 25px;
            text-transform: uppercase;
        }
        .cover-page table {
            margin: 25px auto;
            width: 90%;
        }
        a {
            color: #002452;
            text-decoration: none;
        }
    }

    body {
        font-family: "Times New Roman", Times, Georgia, serif;
        font-size: 11.5pt;
        line-height: 1.55;
        color: #1a1a1a;
        background-color: #fdfdfd;
        margin: 0;
        padding: 40px;
        max-width: 900px;
        margin-left: auto;
        margin-right: auto;
    }

    h1, h2, h3, h4, h5, h6 {
        font-family: "Times New Roman", Times, Georgia, serif;
        color: #002452;
        font-weight: bold;
        break-after: avoid;
        page-break-after: avoid;
    }

    h1 {
        font-size: 20pt;
        text-align: center;
        margin-top: 25px;
        margin-bottom: 15px;
        line-height: 1.25;
    }

    h2 {
        font-size: 15pt;
        border-bottom: 1.5px solid #002452;
        padding-bottom: 4px;
        margin-top: 28px;
        margin-bottom: 14px;
    }

    h3 {
        font-size: 12.5pt;
        margin-top: 20px;
        margin-bottom: 10px;
    }

    h4 {
        font-size: 11.5pt;
        font-style: italic;
        margin-top: 14px;
        margin-bottom: 6px;
    }

    p {
        margin-top: 0;
        margin-bottom: 10px;
        text-align: justify;
        text-justify: inter-word;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        margin: 16px 0;
        font-size: 9.5pt;
        break-inside: auto;
        page-break-inside: auto;
    }

    tr {
        break-inside: avoid;
        page-break-inside: avoid;
    }

    th, td {
        border: 1px solid #444;
        padding: 6px 9px;
        vertical-align: top;
    }

    th {
        background-color: #f1f5f9;
        color: #002452;
        font-weight: bold;
        text-align: left;
    }

    tr:nth-child(even) td {
        background-color: #fcfcfc;
    }

    ul, ol {
        margin-top: 4px;
        margin-bottom: 12px;
        padding-left: 24px;
    }

    li {
        margin-bottom: 4px;
        text-align: justify;
    }

    pre {
        background: #f8fafc;
        border: 1px solid #cbd5e1;
        border-left: 4px solid #002452;
        border-radius: 4px;
        padding: 10px 14px;
        font-family: "Courier New", Courier, Consolas, monospace;
        font-size: 8.5pt;
        line-height: 1.35;
        white-space: pre-wrap;
        word-wrap: break-word;
        margin: 14px 0;
        break-inside: avoid;
        page-break-inside: avoid;
    }

    code {
        font-family: "Courier New", Courier, Consolas, monospace;
        font-size: 9pt;
        background: #f1f5f9;
        padding: 2px 4px;
        border-radius: 3px;
    }

    pre code {
        background: transparent;
        padding: 0;
        border-radius: 0;
        font-size: 8.5pt;
    }

    blockquote {
        margin: 14px 0;
        padding: 10px 18px;
        background: #f8fafc;
        border-left: 4px solid #002452;
        font-style: italic;
        color: #334155;
    }

    hr {
        border: 0;
        height: 1px;
        background: #e2e8f0;
        margin: 20px 0;
    }

    .photo-box {
        text-align: center;
        font-family: monospace;
    }

    .biodata-break {
        margin-top: 20px;
    }
    """

    full_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ScamPatrol - EPICS Phase-I Project Report</title>
    <style>
    {css}
    </style>
</head>
<body>
    {html_body}
</body>
</html>
"""

    with open(HTML_OUT, "w", encoding="utf-8") as f:
        f.write(full_html)
    print(f"Generated HTML: {HTML_OUT}")

if __name__ == "__main__":
    build_html()
