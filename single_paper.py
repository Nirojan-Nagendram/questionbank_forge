import pymupdf
from utility import SOURCES
from pipeline import run_on_paper

pdf = r"pdf_folder\PMT\Maths\edexcel\question_by_topic\grade_3\question\Transformations - Mixed Transformations QP.pdf"

doc = pymupdf.open(pdf)
cfg = SOURCES["corbett textbook"]
run_on_paper(pdf, doc, cfg)
