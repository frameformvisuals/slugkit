"""slugkit: turn arbitrary text into clean, URL-friendly slugs."""

import re
import unicodedata


def slugify(text: str) -> str:
    """Return a lowercase, hyphen-separated slug for *text*.

    Accented characters are folded to ASCII, runs of non-alphanumeric
    characters collapse to a single hyphen, and leading/trailing hyphens
    are stripped.
    """
    # Normalize accents (é -> e) by decomposing and dropping combining marks.
    normalized = unicodedata.normalize("NFKD", text)
    ascii_text = normalized.encode("ascii", "ignore").decode("ascii")

    ascii_text = ascii_text.lower()
    # Replace any run of characters that aren't a-z or 0-9 with a hyphen.
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text)
    return slug.strip("-")
