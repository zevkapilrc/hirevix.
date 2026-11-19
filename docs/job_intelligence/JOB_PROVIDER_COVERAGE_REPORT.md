# JOB PROVIDER COVERAGE REPORT
**Hirevix AI Career Operating System — Multi-Provider Global Aggregation**

---

## 1. Provider Portfolio Overview

Hirevix aggregates live job listings across 6 distinct provider adapters to provide comprehensive coverage across Indian tech hubs, European tech markets, North American ecosystems, and worldwide remote opportunities.

| Provider | Type | Primary Geographies | Volume Potential | Typical Roles | Authentication |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Adzuna API** | Direct Index | India, US, UK, CA, AU, DE, FR, SG, ZA, NL, NZ | 50+ per query | All sectors, Engineering, Tech, Finance, Operations | App ID + App Key |
| **Arbeitnow API** | Open Job Board API | Germany, Europe, Worldwide Remote | 300+ per batch | Software Eng, Product, AI/ML, DevOps, Executive | Free / Open REST |
| **Remotive API** | Remote Community API | Worldwide Remote, US/Canada, Europe | 15 - 50 per batch | Full Stack, Frontend, Backend, AI, Design, Marketing | Free / Open REST |
| **Jobicy API** | Global Remote API | North America, EMEA, LATAM, APAC | 20 - 50 per batch | Cybersecurity, Cloud, Mobile, Sales, Data Science | Free / Open REST |
| **JSearch API** | RapidAPI Aggregator | Global, India, US | Fallback | Google Jobs indexed listings | RapidAPI Key (optional) |
| **Active Jobs DB** | RapidAPI ATS Aggregator | US, India, Global | Fallback | Greenhouse, Lever, Workday ATS feeds | RapidAPI Key (optional) |

---

## 2. Granular Country Code Routing (Adzuna)

Adzuna API supports country-specific endpoint routing:
`https://api.adzuna.com/v1/api/jobs/{country_code}/search/{page}`

| Target Country | Code | Primary Hubs Indexed |
| :--- | :--- | :--- |
| **India** | `in` | Bengaluru, Hyderabad, Chennai, Mumbai, Pune, Delhi NCR, Kolkata |
| **United States** | `us` | San Francisco, New York, Seattle, Austin, Boston, Chicago, Remote |
| **United Kingdom** | `gb` | London, Manchester, Edinburgh, Bristol, Cambridge, Birmingham |
| **Canada** | `ca` | Toronto, Vancouver, Montreal, Ottawa, Calgary |
| **Australia** | `au` | Sydney, Melbourne, Brisbane, Perth, Adelaide |
| **Germany** | `de` | Berlin, Munich, Frankfurt, Hamburg, Cologne, Stuttgart |
| **France** | `fr` | Paris, Lyon, Toulouse, Marseille, Nantes |
| **Singapore** | `sg` | Singapore Central, One-North, Jurong |
| **South Africa** | `za` | Johannesburg, Cape Town, Durban, Pretoria |
| **Netherlands** | `nl` | Amsterdam, Rotterdam, Utrecht, Eindhoven |
| **New Zealand** | `nz` | Auckland, Wellington, Christchurch |

---

## 3. Remote Opportunity Coverage Strategy

To solve the distinction between **"Remote within Country"** and **"Worldwide Remote"**:
- **Worldwide Remote:** Sourced via Remotive, Jobicy, and Arbeitnow (where `remote == True` and candidate location is unrestricted).
- **Remote in-country:** Sourced via Adzuna (`workMode == "Remote"` within queried country) and country-targeted remote postings.
- **Hybrid / On-site:** Accurately parsed with city and metropolitan state resolution.
