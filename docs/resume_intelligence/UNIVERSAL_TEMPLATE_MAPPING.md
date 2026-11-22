# HIREVIX — UNIVERSAL TEMPLATE MAPPING MATRIX
## Zero-Loss Mapping from Canonical ResumeData to All 15 Production Templates

**Engine:** `frontend/src/modules/templates/components/ResumeTemplateRenderer.tsx`  
**Templates Supported:** 15 Dedicated Production Renderers  

---

## 1. Mapping Matrix Across 15 Templates

| Canonical Section | SingleColumn | DoubleColumn | Modern | IvyLeague | Elegant | Crest | Polished | Imprint | Timeline | Creative | Stylish | Contemporary | TimelineLogos | Classic | HighPerformer |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Personal Info** | Header | Top-Split | Modern Bar | Centered | Executive | Crest Box | Side Rail | Compact Top | Left Axis | Creative Box | Split Hero | Contemporary | Logo Top | Classic Centered | Tech Strip |
| **Summary** | Section 1 | Left Main | Top Hero | Italics Lead | Lead Story | Executive Lead | Top Body | Lead Brief | Top Axis | Pitch | Story | Lead Text | Lead Story | Top Block | Executive Summary |
| **Experience** | Full Width | Left Col | Left Col | Full Width | Full Width | Left Col | Main Body | Compact List | Axis Line | Portfolio Grid | Left Col | Center Flow | Logo Timeline | Classic List | Full Stack Flow |
| **Education** | Full Width | Right Col | Right Col | Full Width | Right Col | Right Col | Side Rail | Compact Row | Axis Dot | Sidebar | Right Col | Right Rail | Timeline Dot | Classic List | Right Rail |
| **Skills** | Full Width | Right Rail | Right Rail | Full Width | Bottom Bar | Right Rail | Badges Rail | Compact Grid | Tech Axis | Skill Tags | Color Pills | Badges Box | Tech Line | Comma List | Categorized Matrix |
| **Projects** | Full Width | Left Col | Left Col | Full Width | Left Col | Left Col | Main Body | Compact Grid | Axis Line | Visual Grid | Left Col | Main Grid | Timeline Line | Classic Block | Deep Tech Stack |
| **Certifications** | Full Width | Right Col | Right Col | Full Width | Right Col | Right Col | Side Rail | List Items | Axis Dot | Badges | Right Col | Right Rail | Badges | Classic List | Verification Badges |
| **Achievements** | Full Width | Right Rail | Right Rail | Full Width | Left Col | Right Rail | Side Rail | Compact Row | Axis Star | Trophy Box | Right Col | Right Rail | Star Line | Classic List | Metric Highlights |
| **Publications** | Full Width | Left Col | Right Col | Full Width | Left Col | Left Col | Main Body | Compact Row | Axis Line | Academic Box | Left Col | Main Stream | Axis Item | Classic List | Research Papers |
| **Volunteer** | Full Width | Left Col | Right Col | Full Width | Right Col | Left Col | Side Rail | Compact Row | Axis Dot | Service Box | Right Col | Main Stream | Axis Dot | Classic List | Community Lead |
| **Training** | Full Width | Right Col | Right Col | Full Width | Right Col | Right Col | Side Rail | Compact Row | Axis Dot | Course Grid | Right Col | Right Rail | Axis Dot | Classic List | Coursework |
| **Custom Sections** | Full Width | Left Col | Right Col | Full Width | Left Col | Left Col | Main Body | Bottom Rows | Axis End | Custom Box | Left Col | Main Stream | Axis End | Classic List | Custom Highlights |
| **References** | Full Width | Right Col | Right Col | Full Width | Bottom Bar | Right Rail | Side Rail | Bottom Row | Axis End | Card Box | Right Col | Right Rail | Axis End | Classic List | Professional Vouch |
| **Watermark** | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot | Subtle Foot |

---

## 2. Dynamic Fallback & Graceful Degradation Rules

1. **Empty Section Collapse:** If a resume contains no publications, references, or volunteer work, those sections evaluate to `null` via `hasPublications()`, `hasVolunteer()`, etc., and collapse completely with zero leftover white space.
2. **Column Height Balancing:** Two-column templates (`DoubleColumn`, `Modern`, `Polished`, `Crest`) balance experience and custom sections on the left (65% width) and skills, certifications, education, and awards on the right (35% width).
3. **No Placeholders:** If a user has 1 project, only 1 project is rendered. Dummy or placeholder cards are never displayed for authenticated or analyzed resumes.
