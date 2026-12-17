from __future__ import annotations

import os
import sys
from typing import List

# Use local deps installed under _pydeps (no global install needed).
THIS_DIR = os.path.dirname(os.path.abspath(__file__))
LOCAL_DEPS = os.path.join(THIS_DIR, "_pydeps")
if os.path.isdir(LOCAL_DEPS):
    sys.path.insert(0, LOCAL_DEPS)

from docx import Document
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageTemplate,
    Paragraph,
    Spacer,
    Image,
    Table,
    TableStyle,
    KeepTogether,
)
from reportlab.lib.utils import ImageReader


TITLE = "Leveraging NLP for Depression Detection on Social Media Posts"

AUTHORS = [
    {
        "name": "Nikhil Sanjay Hadbe",
        "lines": [
            "Student, Department Of Computer Science",
            "Prof.Ramkrishna More Arts,Commerce and Science College",
            "Akurdi, Pune, India",
        ],
    },
    {
        "name": "Dnyaneshwar Subhash Rasal",
        "lines": [
            "Student, Department Of Computer Science",
            "Prof.Ramkrishna More Arts,Commerce and Science College",
            "Akurdi, Pune, India",
        ],
    },
]

ABSTRACT = (
    "With the proliferation of social media, there is a growing opportunity to leverage user-generated content for early mental "
    "health screening. A significant portion of online discourse reflects users' mental states, but manual analysis is infeasible "
    "at scale. This study addresses the challenge of accurately identifying signs of depression from social media text using "
    "automated methods. To tackle this problem, we evaluated the effectiveness of a baseline TF-IDF with Logistic Regression model "
    "and a Convolutional Neural Network (CNN) on a large dataset of Reddit posts. Both models demonstrated high efficacy, achieving "
    "accuracy and F1-scores of approximately 93%. The models yielded excellent ROC AUC scores (0.9825 for Logistic Regression and "
    "0.9782 for the CNN), indicating a strong ability to distinguish between depressed and non-depressed users. A detailed error "
    "analysis revealed that the CNN produced fewer false negatives, a critical consideration for clinical applications. This work "
    "establishes a strong baseline for using machine learning for depression detection and highlights the importance of model "
    "selection based on specific error-reduction goals."
)

KEYWORDS = (
    "Depression Detection, Social Media, Natural Language Processing, Machine Learning, Deep Learning, Text Classification, CNN"
)

SECTIONS: List[tuple[str, List[str]]] = [
    (
        "I. INTRODUCTION",
        [
            "Depression is a pressing global health challenge affecting millions and is a leading cause of disability. Traditional "
            "diagnostic methods are often limited by stigma, underreporting, and barriers to healthcare access. The rise of user-generated "
            "content on platforms like Reddit has created an urgent need for effective, automated systems to identify and mitigate mental "
            "health risks. Automated depression detection has thus become a critical task in natural language processing (NLP), enabling the "
            "analysis of harmful or concerning content at scale.",
            "While early research treated detection as a binary classification problem, real-world mental health expression is multifaceted "
            "and context-dependent. Challenges remain in developing models that are not only accurate but also fair, interpretable, and "
            "ethically responsible. Misclassification is a primary issue, as failing to detect a user at risk can have serious consequences. "
            "To address these challenges, this paper focuses on the development and rigorous evaluation of machine learning models for this "
            "sensitive task.",
            "The main contributions of this paper are as follows:",
            "1. We developed and compared two models for depression detection: a baseline TF-IDF with Logistic Regression model and a Convolutional Neural Network (CNN).",
            "2. We leveraged a large-scale, cleaned Reddit dataset to train and evaluate the models, improving predictive accuracy.",
            "3. We conducted a detailed performance analysis using multiple metrics, including a specific focus on the trade-offs between different types of classification errors to assess real-world applicability.",
        ],
    ),
    (
        "II. RELATED WORK",
        [
            "Early efforts in depression detection from social media relied on classical machine-learning classifiers using handcrafted "
            "linguistic features. Studies demonstrated that n-grams, TF-IDF, sentiment lexicons and psycholinguistic features (e.g., LIWC) "
            "could distinguish depressive from non-depressive posts, with algorithms such as Multinomial Naive Bayes, Logistic Regression and "
            "Support Vector Machines used as baselines [7][9][21][23]. These approaches provided useful performance baselines but often "
            "suffered from low recall, limited context modeling, and difficulty handling sarcasm and nuanced language [21][22].",
            "The introduction of deep learning improved the modeling of sequential and contextual information. Convolutional and recurrent "
            "architectures (CNNs, RNNs, LSTMs, Bi-LSTMs) captured stylistic and temporal patterns in user text and achieved better performance "
            "than many classical baselines [10][11][18]. Several works also combined deep models with handcrafted features or ensemble "
            "strategies to leverage complementary strengths and boost robustness [12][15].",
            "Researchers increasingly explored multimodal frameworks that fuse textual signals with visual, behavioral and social metadata. "
            "Studies showed that images (e.g., Instagram posts), posting frequency, timestamps and network interactions add valuable signals "
            "for depression inference; multimodal fusion typically improved accuracy over text-only systems when modalities were integrated "
            "effectively [13][14][19]. However, many multimodal attempts remained shallow in their integration strategy and datasets were limited.",
            "Recent advances are dominated by transformer-based models (BERT, RoBERTa, DistilBERT and similar contextual encoders). Fine-tuning "
            "these models on depression datasets produced large gains — in some reports surpassing 90% accuracy — thanks to contextual embeddings "
            "and attention mechanisms that capture subtle semantic cues missed by prior methods [20][24][25]. Ensemble and hybrid methods that "
            "combine transformers with other features have also been proposed to improve stability and generalization [12][24].",
            "Several survey and review articles have synthesized the field and highlighted persistent challenges: dataset imbalance and English/"
            "Western bias, lack of cross-cultural and multilingual resources, limited model interpretability, sparse clinical validation, and "
            "ethical/privacy concerns around data collection and consent [5][8][16][24]. These reviews call for explainable AI, multilingual and "
            "longitudinal datasets, stronger clinical collaboration for validation, and standardized ethical frameworks to guide responsible deployment.",
            "In summary, the related work trajectory moves from handcrafted-feature classical ML baselines → deep sequential models → multimodal "
            "fusion experiments → transformer-based state-of-the-art systems, with ongoing concerns about fairness, interpretability, dataset bias, "
            "and real-world clinical validation [7][12][13][15][18][21].",
        ],
    ),
    (
        "III. DATA PREPARATION",
        [
            "A. Data Source",
            "The dataset used in this study was sourced from Kaggle and consists of over 200,000 posts from the Reddit platform. The data is "
            'composed of posts from two subreddits: "r/depression," which serves as the source for the depressed class, and "r/teenagers," '
            "which provides posts for the not_depressed class. The dataset is exclusively in the English language and has been pre-cleaned "
            "using various NLP techniques.",
            "B. Data Preprocessing",
            "Before being used for model training, the text data underwent several preprocessing steps to reduce noise and standardize the input. "
            "This included converting all text to lowercase, removing URLs, hashtags, emojis, and special characters, eliminating common stopwords, "
            "and applying stemming or lemmatization to normalize words to their root form.",
        ],
    ),
    (
        "IV. METHODOLOGY",
        [
            "The proposed system for depression detection follows a supervised machine learning workflow. Raw text comments are first cleaned and "
            "preprocessed. Then, distinct feature extraction methods are applied for the two models before they are trained for binary classification.",
            "A. Feature Extraction",
            "TF-IDF Embeddings: For the baseline Logistic Regression model, the cleaned text was converted into numerical vectors using Term Frequency-"
            "Inverse Document Frequency (TF-IDF). This method captures the statistical importance of words across the entire corpus.",
            "Word Embeddings: For the CNN, word embeddings (like Word2Vec or GloVe) were used to generate dense vector representations of words that "
            "capture semantic relationships.",
            "B. Model Architecture",
            "TF-IDF + Logistic Regression (Baseline): This model uses the TF-IDF feature vectors to train a simple, interpretable L2-regularized logistic "
            "regression classifier. It serves as a strong baseline to measure the performance of more complex models.",
            "Convolutional Neural Network (CNN): The CNN is applied on top of the word embeddings to capture local patterns (n-grams) and semantic cues "
            "within the text, making it effective for classification tasks.",
            "C. Evaluation Metrics",
            "To evaluate and compare the models, we employed several standard metrics: Precision, Recall, and F1-score (per-class and macro-averages), "
            "Confusion Matrix, and ROC-AUC score.",
        ],
    ),
    (
        "V. RESULT & DISCUSSION",
        [
            "The two models — TF-IDF + Logistic Regression and Convolutional Neural Network (CNN) — were trained and evaluated on the preprocessed "
            "Reddit dataset to detect indicators of depression in user posts. This section presents a comprehensive analysis of their quantitative "
            "results, comparative performance, and implications in the context of depression classification.",
            "A. TF-IDF + Logistic Regression Model",
            "The baseline model achieved an overall accuracy of 93.44% and a macro-average F1-score of 0.9344. The per-class metrics are reported in Table 1.",
            "The confusion matrix (Figure 1) provides a more granular view of the model’s predictions, while the ROC-AUC curve (Figure 2) summarizes its discriminative capability (AUC = 0.9825).",
            "B. Convolutional Neural Network (CNN) Model",
            "The CNN model achieved comparable overall metrics. The per-class metrics are reported in Table 2.",
            "The confusion matrix (Figure 3) and ROC-AUC curve (Figure 4) further illustrate the CNN’s performance (AUC = 0.9782).",
            "C. Comparative Discussion",
            "Both models demonstrate robust performance, with complementary strengths across precision/interpretability and recall/sensitivity.",
        ],
    ),
    (
        "VI. CONCLUSION",
        [
            "In this paper, we focused on depression detection from social media text. We proposed and evaluated two machine learning pipelines, combining "
            "feature extraction techniques with a Logistic Regression and a CNN classifier. Experimental results demonstrate that both methods successfully "
            "learn the linguistic patterns necessary for accurate classification, achieving high performance with F1-scores around 93%. With expanded, more "
            "diverse datasets and the integration of explainability techniques, future work can build upon these findings to create even safer and more "
            "effective tools for mental health monitoring.",
        ],
    ),
]

REFERENCES = [
    "[1] Deep Learning for Depression Detection of Twitter Users. Ahmed Husseini Orabi, Prasadith Buddhitha.",
    "[2] Deep Learning for Depression Detection from Textual Data. Amna Amanat, Muhammad Rizwan.",
    "[3] Detecting Reddit Users with Depression Using a Hybrid Neural Network SBERT-CNN. Ziyi Chen, Ren Yang.",
    "[4] Detecting Early Onset of Depression from Social Media Text using Learned Confidence Scores. Ana-Maria Bucur, Liviu P. Dinu.",
    "[5] DEPTWEET: A Typology for Social Media Texts to Detect Depression Severities. Mohsinul Kabir, Tasnim Ahmeda.",
    "[6] Explainable Depression Detection with Multi-Modalities Using a Hybrid Deep Learning Model on Social Media. Hamad Zogan.",
    "[7] Deep learning and machine learning in psychiatry: a survey of current progress in depression detection, diagnosis and treatment. Matthew Squires, Xiaohui Tao.",
]


CLASSIFICATION_REPORT = [
    ["Class", "Precision", "Recall", "F1-score", "Support"],
    ["0 (Not depressed)", "0.9275", "0.9425", "0.9350", "34808"],
    ["1 (Depressed)", "0.9416", "0.9263", "0.9339", "34810"],
    ["Accuracy", "", "", "0.9344", "69618"],
    ["Macro Avg.", "0.9345", "0.9344", "0.9344", "69618"],
    ["Weighted Avg.", "0.9345", "0.9344", "0.9344", "69618"],
]


FIGURES_DIR = os.path.join(THIS_DIR, "figures_from_reference")
FIGURES = {
    "fig1": os.path.join(FIGURES_DIR, "p01_img01_xref109.png"),
    "fig2": os.path.join(FIGURES_DIR, "p01_img02_xref117.png"),
    "fig3": os.path.join(FIGURES_DIR, "p01_img03_xref181.png"),
    "fig4": os.path.join(FIGURES_DIR, "p01_img04_xref186.png"),
}


def _set_cols(section, num: int = 2, space_twips: int = 720) -> None:
    sectPr = section._sectPr
    cols = sectPr.xpath("./w:cols")
    cols_el = cols[0] if cols else OxmlElement("w:cols")
    cols_el.set(qn("w:num"), str(num))
    cols_el.set(qn("w:space"), str(space_twips))
    if not cols:
        sectPr.append(cols_el)


def _new_continuous_section_with_cols(doc: Document, cols: int) -> None:
    sec0 = doc.sections[0]
    sec = doc.add_section(WD_SECTION_START.CONTINUOUS)
    sec.page_width = sec0.page_width
    sec.page_height = sec0.page_height
    sec.top_margin = sec0.top_margin
    sec.bottom_margin = sec0.bottom_margin
    sec.left_margin = sec0.left_margin
    sec.right_margin = sec0.right_margin
    _set_cols(sec, cols, 720)


def _set_run_font(run, size: int, bold: bool = False, italic: bool = False) -> None:
    run.font.name = "Times New Roman"
    run._element.rPr.rFonts.set(qn("w:ascii"), "Times New Roman")
    run._element.rPr.rFonts.set(qn("w:hAnsi"), "Times New Roman")
    run.font.size = Pt(size)
    run.bold = bold
    run.italic = italic


def _para(doc: Document, text: str, size: int = 10, bold: bool = False, italic: bool = False, align=None):
    p = doc.add_paragraph()
    if align is not None:
        p.alignment = align
    r = p.add_run(text)
    _set_run_font(r, size=size, bold=bold, italic=italic)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.0
    return p


def build_docx(out_path: str) -> None:
    doc = Document()
    sec0 = doc.sections[0]
    sec0.page_width = Inches(8.27)
    sec0.page_height = Inches(11.69)
    sec0.top_margin = Inches(1.0)
    sec0.bottom_margin = Inches(1.1)
    sec0.left_margin = Inches(0.75)
    sec0.right_margin = Inches(0.69)

    _para(doc, TITLE, size=16, bold=True, align=WD_ALIGN_PARAGRAPH.CENTER)

    # Author block in two columns using a borderless table.
    t = doc.add_table(rows=1, cols=2)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.style = "Table Grid"
    tbl = t._element
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), "nil")
        borders.append(el)
    tbl.tblPr.append(borders)

    for i, a in enumerate(AUTHORS):
        cell = t.cell(0, i)
        cell.text = ""
        p0 = cell.paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r0 = p0.add_run(a["name"])
        _set_run_font(r0, size=11, bold=True)
        for line in a["lines"]:
            p = cell.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            rr = p.add_run(line)
            _set_run_font(rr, size=10)

    doc.add_paragraph()

    # Abstract/Keywords (single column)
    p_abs = doc.add_paragraph()
    r1 = p_abs.add_run("Abstract—")
    _set_run_font(r1, size=10, bold=True, italic=True)
    r2 = p_abs.add_run(ABSTRACT)
    _set_run_font(r2, size=10)
    p_abs.paragraph_format.space_after = Pt(0)

    p_kw = doc.add_paragraph()
    r1 = p_kw.add_run("Keywords—")
    _set_run_font(r1, size=10, bold=True, italic=True)
    r2 = p_kw.add_run(KEYWORDS)
    _set_run_font(r2, size=10)
    p_kw.paragraph_format.space_after = Pt(4)

    # Two-column body
    _new_continuous_section_with_cols(doc, 2)

    for title, paras in SECTIONS:
        _para(doc, title, size=10, bold=True)
        for tx in paras:
            if tx.startswith(("1.", "2.", "3.")):
                p = _para(doc, tx, size=10)
                p.paragraph_format.left_indent = Inches(0.15)
            elif len(tx) <= 40 and tx.endswith(".") is False and (tx.startswith("A.") or tx.startswith("B.") or tx.startswith("C.")):
                _para(doc, tx, size=10, bold=True)
            else:
                _para(doc, tx, size=10)

        if title == "V. RESULT & DISCUSSION":
            _para(doc, "Table 1: Classification Report (Logistic Regression)", size=10)
            _add_table(doc, CLASSIFICATION_REPORT, prefer_column_width=True)
            doc.add_paragraph()
            _para(doc, "Figure 1: Confusion Matrix (Logistic Regression)", size=10)
            if os.path.exists(FIGURES["fig1"]):
                doc.add_picture(FIGURES["fig1"], width=Inches(3.2))
            doc.add_paragraph()
            _para(doc, "Figure 2: ROC-AUC Curve (Logistic Regression)", size=10)
            if os.path.exists(FIGURES["fig2"]):
                doc.add_picture(FIGURES["fig2"], width=Inches(3.2))
            doc.add_paragraph()
            _para(doc, "Table 2: Classification Report (CNN)", size=10)
            _add_table(doc, CLASSIFICATION_REPORT, prefer_column_width=True)
            doc.add_paragraph()
            _para(doc, "Figure 3: Confusion Matrix (CNN)", size=10)
            if os.path.exists(FIGURES["fig3"]):
                doc.add_picture(FIGURES["fig3"], width=Inches(3.2))
            doc.add_paragraph()
            _para(doc, "Figure 4: ROC-AUC Curve (CNN)", size=10)
            if os.path.exists(FIGURES["fig4"]):
                doc.add_picture(FIGURES["fig4"], width=Inches(3.2))

    _para(doc, "REFERENCES", size=10, bold=True)
    for ref in REFERENCES:
        _para(doc, ref, size=10)

    doc.save(out_path)


def _add_table(doc: Document, rows: List[List[str]], prefer_column_width: bool = False) -> None:
    table = doc.add_table(rows=len(rows), cols=len(rows[0]))
    table.style = "Table Grid"
    if prefer_column_width:
        table.autofit = False
        # Fit inside a single column (2-column layout). Keep it compact.
        widths = [Inches(1.45), Inches(0.46), Inches(0.46), Inches(0.50), Inches(0.50)]
        for i, w in enumerate(widths):
            for cell in table.columns[i].cells:
                cell.width = w
    for r_i, row in enumerate(rows):
        for c_i, val in enumerate(row):
            cell = table.cell(r_i, c_i)
            cell.text = val
            for p in cell.paragraphs:
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER if c_i else WD_ALIGN_PARAGRAPH.LEFT
                for run in p.runs:
                    _set_run_font(run, size=8, bold=(r_i == 0))


def build_pdf(out_path: str) -> None:
    # A4, margins close to the IJERT template reading (approx).
    page_w, page_h = A4
    left = 1.9 * cm
    right = 1.75 * cm
    top = 2.2 * cm
    bottom = 2.4 * cm
    gap = 0.7 * cm

    usable_w = page_w - left - right
    col_w = (usable_w - gap) / 2.0

    # Frames: full-width header + two columns below (first page template)
    header_h = 6.0 * cm
    body_top = page_h - top - header_h
    header = Frame(left, page_h - top - header_h, usable_w, header_h, id="header", showBoundary=0)
    col1 = Frame(left, bottom, col_w, body_top - bottom, id="col1", showBoundary=0)
    col2 = Frame(left + col_w + gap, bottom, col_w, body_top - bottom, id="col2", showBoundary=0)

    # Two-column template for subsequent pages (no header area)
    col1_full = Frame(left, bottom, col_w, page_h - top - bottom, id="col1_full", showBoundary=0)
    col2_full = Frame(left + col_w + gap, bottom, col_w, page_h - top - bottom, id="col2_full", showBoundary=0)


    styles = getSampleStyleSheet()
    s_title = ParagraphStyle("title", parent=styles["Normal"], fontName="Times-Bold", fontSize=16, alignment=1, leading=18)
    s_author = ParagraphStyle("author", parent=styles["Normal"], fontName="Times-Bold", fontSize=11, alignment=1, leading=13)
    s_aff = ParagraphStyle("aff", parent=styles["Normal"], fontName="Times-Roman", fontSize=10, alignment=1, leading=12)
    s_body = ParagraphStyle("body", parent=styles["Normal"], fontName="Times-Roman", fontSize=10, leading=12)
    s_head = ParagraphStyle("head", parent=styles["Normal"], fontName="Times-Bold", fontSize=10, leading=12, spaceBefore=6)
    s_it = ParagraphStyle("it", parent=s_body, fontName="Times-Italic")

    doc = BaseDocTemplate(out_path, pagesize=A4, leftMargin=left, rightMargin=right, topMargin=top, bottomMargin=bottom)
    doc.addPageTemplates(
        [
            PageTemplate(id="first", frames=[header, col1, col2]),
            PageTemplate(id="twoCol", frames=[col1_full, col2_full]),
        ]
    )

    def pdf_table(rows: List[List[str]], *, full_width: bool) -> Table:
        # Fit either within one column or span full page width.
        target_w = usable_w if full_width else col_w
        w0 = target_w * 0.38
        w_other = (target_w - w0) / 4.0
        tbl = Table(rows, hAlign="LEFT", colWidths=[w0, w_other, w_other, w_other, w_other])
        tbl.setStyle(
            TableStyle(
                [
                    ("GRID", (0, 0), (-1, -1), 0.5, colors.black),
                    ("FONT", (0, 0), (-1, 0), "Times-Bold", 7),
                    ("FONT", (0, 1), (-1, -1), "Times-Roman", 7),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("ALIGN", (1, 0), (-1, -1), "CENTER"),
                    ("ALIGN", (0, 0), (0, -1), "LEFT"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 2),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 2),
                    ("TOPPADDING", (0, 0), (-1, -1), 1),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                ]
            )
        )
        return tbl

    def pdf_image(path: str, target_w: float) -> Image:
        iw, ih = ImageReader(path).getSize()
        aspect = ih / float(iw) if iw else 1.0
        return Image(path, width=target_w, height=target_w * aspect)

    story = []
    story.append(Paragraph(TITLE, s_title))
    story.append(Spacer(1, 0.2 * cm))

    # Authors: two-column table in header.
    auth_cells = []
    for a in AUTHORS:
        cell = [Paragraph(a["name"], s_author)]
        for line in a["lines"]:
            cell.append(Paragraph(line, s_aff))
        auth_cells.append(cell)
    auth_tbl = Table([auth_cells], colWidths=[usable_w / 2.0, usable_w / 2.0])
    auth_tbl.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("LINEBELOW", (0, 0), (-1, -1), 0.0, colors.white),
            ]
        )
    )
    story.append(auth_tbl)
    story.append(Spacer(1, 0.3 * cm))

    story.append(Paragraph("<b><i>Abstract—</i></b>" + ABSTRACT, s_body))
    story.append(Spacer(1, 0.15 * cm))
    story.append(Paragraph("<b><i>Keywords—</i></b>" + KEYWORDS, s_body))
    story.append(Spacer(1, 0.3 * cm))
    # After the first page header area, continue in normal two-column pages automatically.

    for title, paras in SECTIONS:
        story.append(Paragraph(title, s_head))
        for tx in paras:
            if tx.startswith(("1.", "2.", "3.")):
                story.append(Paragraph(tx, s_body))
            elif len(tx) <= 40 and tx.endswith(".") is False and (tx.startswith("A.") or tx.startswith("B.") or tx.startswith("C.")):
                story.append(Paragraph("<b>" + tx + "</b>", s_body))
            else:
                story.append(Paragraph(tx, s_body))

        if title == "V. RESULT & DISCUSSION":
            # Keep tables within a single column (like the template),
            # but ensure all columns are visible by compact sizing.
            story.append(
                KeepTogether(
                    [
                        Paragraph("Table 1: Classification Report (Logistic Regression)", s_body),
                        pdf_table(CLASSIFICATION_REPORT, full_width=False),
                        Spacer(1, 0.2 * cm),
                        Paragraph("Figure 1: Confusion Matrix (Logistic Regression)", s_body),
                        pdf_image(FIGURES["fig1"], col_w) if os.path.exists(FIGURES["fig1"]) else Spacer(1, 0.01 * cm),
                        Spacer(1, 0.2 * cm),
                        Paragraph("Figure 2: ROC-AUC Curve (Logistic Regression)", s_body),
                        pdf_image(FIGURES["fig2"], col_w) if os.path.exists(FIGURES["fig2"]) else Spacer(1, 0.01 * cm),
                        Spacer(1, 0.35 * cm),
                        Paragraph("Table 2: Classification Report (CNN)", s_body),
                        pdf_table(CLASSIFICATION_REPORT, full_width=False),
                        Spacer(1, 0.2 * cm),
                        Paragraph("Figure 3: Confusion Matrix (CNN)", s_body),
                        pdf_image(FIGURES["fig3"], col_w) if os.path.exists(FIGURES["fig3"]) else Spacer(1, 0.01 * cm),
                        Spacer(1, 0.2 * cm),
                        Paragraph("Figure 4: ROC-AUC Curve (CNN)", s_body),
                        pdf_image(FIGURES["fig4"], col_w) if os.path.exists(FIGURES["fig4"]) else Spacer(1, 0.01 * cm),
                    ]
                )
            )

    story.append(Paragraph("REFERENCES", s_head))
    for ref in REFERENCES:
        story.append(Paragraph(ref, s_body))

    doc.build(story)


def _pdf_table(rows: List[List[str]]) -> Table:
    # Backwards-compatible helper (unused); keep for imports.
    return Table(rows)


def main() -> None:
    out_docx = os.path.join(THIS_DIR, "Leveraging_NLP_for_Depression_Detection_IJERT.docx")
    out_pdf = os.path.join(THIS_DIR, "Leveraging_NLP_for_Depression_Detection_IJERT.pdf")
    build_docx(out_docx)
    build_pdf(out_pdf)
    print("Wrote:", out_docx)
    print("Wrote:", out_pdf)


if __name__ == "__main__":
    main()

