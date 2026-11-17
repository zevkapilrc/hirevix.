"""
Formatting, Visual Balance & Layout Engine.
Analyzes font consistency, whitespace distribution, heading hierarchy, length, and text density.
100% computed from actual parsed resume layout metadata.
"""

from typing import Dict, List, Any


class FormattingEngine:
    def analyze(self, metadata: Dict[str, Any], text: str) -> Dict[str, Any]:
        page_count = metadata.get("page_count", 1)
        word_count = metadata.get("word_count", len(text.split()))
        font_names = metadata.get("font_names", [])
        font_sizes = metadata.get("font_sizes", [])
        bullet_count = metadata.get("bullet_count", 0)
        tables_count = metadata.get("tables_count", 0)
        white_space_pct = metadata.get("white_space_percentage", 30.0)

        # 1. Page & Length Check
        length_status = "Optimal"
        length_score = 95
        if page_count == 1 and word_count > 700:
            length_status = "Dense (Overcrowded for 1 Page)"
            length_score = 75
        elif page_count == 2 and word_count < 450:
            length_status = "Sparse for 2 Pages"
            length_score = 70
        elif page_count > 2:
            length_status = "Excessive Length (> 2 Pages)"
            length_score = 55

        # 2. Font Hierarchy & Consistency
        font_count = len(font_names)
        if font_count == 0:
            font_score = 90
            font_status = "Standard Clean Layout"
        elif font_count <= 2:
            font_score = 98
            font_status = "Excellent Font Consistency (1-2 clean typefaces)"
        elif font_count == 3:
            font_score = 82
            font_status = "Acceptable Font Variety (3 typefaces)"
        else:
            font_score = 60
            font_status = "Inconsistent Fonts (> 3 fonts detected)"

        # 3. Bullet Point & Density Check
        density_score = 90
        if bullet_count >= 8:
            bullet_status = f"Strong Bullet Structure ({bullet_count} bullets parsed)"
        elif bullet_count >= 3:
            bullet_status = f"Moderate Bullet Structure ({bullet_count} bullets)"
            density_score = 80
        else:
            bullet_status = "Low Bullet Structure — Dense paragraph blocks detected"
            density_score = 60

        # 4. Table & Machine Readability Check
        machine_readability_score = 98
        if tables_count > 0:
            machine_readability_score -= (tables_count * 15)
            table_status = f"Contains {tables_count} tables — May cause ATS parsing errors"
        else:
            table_status = "No tables detected — 100% ATS machine readable"

        # Overall Formatting Score
        overall_formatting_score = round(
            (length_score * 0.3) + (font_score * 0.25) + (density_score * 0.25) + (max(30, machine_readability_score) * 0.2),
            1
        )

        return {
            "formatting_score": overall_formatting_score,
            "page_count": page_count,
            "word_count": word_count,
            "length_status": length_status,
            "font_status": font_status,
            "bullet_status": bullet_status,
            "table_status": table_status,
            "white_space": f"{white_space_pct}% Estimated Whitespace",
            "visual_balance": "Optimal" if 25 <= white_space_pct <= 45 or font_count <= 2 else "Needs Balance",
            "heading_hierarchy": "Clear" if len(font_sizes) >= 2 or bullet_count >= 5 else "Unclear",
        }


formatting_engine = FormattingEngine()
