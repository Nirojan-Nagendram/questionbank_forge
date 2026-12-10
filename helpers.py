import re
import pymupdf
import statistics


def find_footer_limit(page, config, default):
    footer_markers = [
        w[1] for w in page.get_text("words") if w[4] == config["LAST_PAGE_FOOTER"]
    ]
    if footer_markers:
        return footer_markers[-1] - config["gap"]
    return default


def strip_chain(text, steps):  # "8:" or "*2." etc
    for step in steps:
        m = re.search(step, text)  # finds digit anywhere in string
        if not m:
            return None
        text = m.group()
    return int(text)  # 8 or 2 etc


def group_line(page_words):
    lines = {}
    for w in page_words:
        # sets line by adding word with block_no, line_no
        lines.setdefault((w[5], w[6]), []).append(w)
    for words in lines.values():
        # Sorts by word no
        words.sort(key=lambda w: w[7])
        # generator yielding lines and line info every pass
        yield " ".join(w[4] for w in words), words


# Check if image is background sized
def is_background(bbox, page_rect):
    rect = pymupdf.Rect(bbox)
    return rect.width > 0.8 * page_rect.width and rect.height > 0.8 * page_rect.height


def collect_info(page, config):
    page_words = page.get_text("words")
    if page_words:
        median_height = statistics.median(w[3] - w[1] for w in page_words)
    else:
        median_height = 0
    words = [
        w
        for w in page_words
        if config["header cutoff"] <= w[1] < page.rect.height - config["footer cutoff"]
    ]
    # x0, y0, x1, y1 = im["bbox"]
    images = [
        im
        for im in page.get_image_info()
        if not is_background(im["bbox"], page.rect)
        and config["header cutoff"]
        <= im["bbox"][1]
        < page.rect.height - config["footer cutoff"]
    ]
    # a pymupdf.Rect: r.x0, r.y0, r.x1, r.y1
    drawings = [
        d
        for d in page.get_drawings()
        if not is_background(d["rect"], page.rect)
        and config["header cutoff"]
        <= d["rect"].y0
        < page.rect.height - config["footer cutoff"]
    ]
    line_texts = []
    line_y0s = []
    for line_text, line_words in group_line(page_words):
        line_texts.append(line_text)
        normalised = [
            w for w in line_words if (w[3] - w[1]) <= 1.5 * median_height
        ] or line_words
        line_y0s.append(min(w[1] for w in normalised))
    return words, images, drawings, line_texts, line_y0s
