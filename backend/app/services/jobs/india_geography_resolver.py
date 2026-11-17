"""
India Geography & State Resolution Engine V4.0
Comprehensive knowledge base mapping 200+ Indian cities, districts, and tech hubs
to all 28 States and 8 Union Territories.
Provides bidirectional resolution, multi-city hub expansion for state-level queries,
and strict geographic match verification.
"""

import re
from typing import Dict, List, Optional, Tuple

ALL_INDIAN_STATES_AND_UTS = [
    # 28 States
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    # 8 Union Territories
    "Delhi", "Chandigarh", "Puducherry", "Jammu & Kashmir", "Ladakh",
    "Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep"
]

# Canonical city-to-state dictionary covering all major metros, tier-1, tier-2, tier-3 IT hubs
CITY_TO_STATE_MAP: Dict[str, str] = {
    # Tamil Nadu
    "chennai": "Tamil Nadu",
    "madras": "Tamil Nadu",
    "coimbatore": "Tamil Nadu",
    "kovai": "Tamil Nadu",
    "madurai": "Tamil Nadu",
    "tiruchirappalli": "Tamil Nadu",
    "trichy": "Tamil Nadu",
    "salem": "Tamil Nadu",
    "tirunelveli": "Tamil Nadu",
    "erode": "Tamil Nadu",
    "vellore": "Tamil Nadu",
    "hosur": "Tamil Nadu",
    "thanjavur": "Tamil Nadu",
    "dindigul": "Tamil Nadu",
    "kanchipuram": "Tamil Nadu",
    "tuticorin": "Tamil Nadu",
    "thoothukudi": "Tamil Nadu",
    "nagercoil": "Tamil Nadu",
    "tiruppur": "Tamil Nadu",
    "karur": "Tamil Nadu",
    "cuddalore": "Tamil Nadu",
    "kumbakonam": "Tamil Nadu",
    "rajapalayam": "Tamil Nadu",
    "neyveli": "Tamil Nadu",
    "ooty": "Tamil Nadu",
    "ranipet": "Tamil Nadu",
    "sivakasi": "Tamil Nadu",

    # Karnataka
    "bangalore": "Karnataka",
    "bengaluru": "Karnataka",
    "mysore": "Karnataka",
    "mysuru": "Karnataka",
    "hubli": "Karnataka",
    "dharwad": "Karnataka",
    "mangalore": "Karnataka",
    "mangaluru": "Karnataka",
    "belgaum": "Karnataka",
    "belagavi": "Karnataka",
    "gulbarga": "Karnataka",
    "kalaburagi": "Karnataka",
    "davanagere": "Karnataka",
    "bellary": "Karnataka",
    "ballari": "Karnataka",
    "shimoga": "Karnataka",
    "shivamogga": "Karnataka",
    "tumkur": "Karnataka",
    "tumakuru": "Karnataka",
    "udupi": "Karnataka",
    "bidar": "Karnataka",
    "hassan": "Karnataka",
    "manipal": "Karnataka",
    "electronic city": "Karnataka",
    "whitefield": "Karnataka",
    "koramangala": "Karnataka",

    # Maharashtra
    "mumbai": "Maharashtra",
    "bombay": "Maharashtra",
    "pune": "Maharashtra",
    "nagpur": "Maharashtra",
    "thane": "Maharashtra",
    "nashik": "Maharashtra",
    "aurangabad": "Maharashtra",
    "chhatrapati sambhaji nagar": "Maharashtra",
    "solapur": "Maharashtra",
    "navi mumbai": "Maharashtra",
    "kolhapur": "Maharashtra",
    "pimpri-chinchwad": "Maharashtra",
    "amravati": "Maharashtra",
    "nanded": "Maharashtra",
    "sangli": "Maharashtra",
    "jalgaon": "Maharashtra",
    "akola": "Maharashtra",
    "latur": "Maharashtra",
    "dhule": "Maharashtra",
    "ahmednagar": "Maharashtra",
    "chandrapur": "Maharashtra",
    "hinjawadi": "Maharashtra",
    "hinjewadi": "Maharashtra",

    # Telangana
    "hyderabad": "Telangana",
    "secunderabad": "Telangana",
    "cyberabad": "Telangana",
    "hitec city": "Telangana",
    "gachibowli": "Telangana",
    "warangal": "Telangana",
    "nizamabad": "Telangana",
    "khammam": "Telangana",
    "karimnagar": "Telangana",
    "ramagundam": "Telangana",
    "mahbubnagar": "Telangana",
    "nalgonda": "Telangana",
    "adilabad": "Telangana",
    "siddipet": "Telangana",

    # Andhra Pradesh
    "visakhapatnam": "Andhra Pradesh",
    "vizag": "Andhra Pradesh",
    "vijayawada": "Andhra Pradesh",
    "guntur": "Andhra Pradesh",
    "nellore": "Andhra Pradesh",
    "kurnool": "Andhra Pradesh",
    "kakinada": "Andhra Pradesh",
    "rajahmundry": "Andhra Pradesh",
    "tirupati": "Andhra Pradesh",
    "kadapa": "Andhra Pradesh",
    "anantapur": "Andhra Pradesh",
    "eluru": "Andhra Pradesh",
    "vizianagaram": "Andhra Pradesh",
    "ongole": "Andhra Pradesh",
    "sri city": "Andhra Pradesh",
    "amaravati": "Andhra Pradesh",

    # Kerala
    "kochi": "Kerala",
    "cochin": "Kerala",
    "thiruvananthapuram": "Kerala",
    "trivandrum": "Kerala",
    "technopark": "Kerala",
    "infopark": "Kerala",
    "kozhikode": "Kerala",
    "calicut": "Kerala",
    "thrissur": "Kerala",
    "kollam": "Kerala",
    "palakkad": "Kerala",
    "alappuzha": "Kerala",
    "kannur": "Kerala",
    "kottayam": "Kerala",
    "malappuram": "Kerala",

    # Gujarat
    "ahmedabad": "Gujarat",
    "surat": "Gujarat",
    "vadodara": "Gujarat",
    "baroda": "Gujarat",
    "rajkot": "Gujarat",
    "bhavnagar": "Gujarat",
    "jamnagar": "Gujarat",
    "junagadh": "Gujarat",
    "gandhinagar": "Gujarat",
    "gift city": "Gujarat",
    "anand": "Gujarat",
    "navsari": "Gujarat",
    "morbi": "Gujarat",
    "nadiad": "Gujarat",
    "surendranagar": "Gujarat",
    "bharuch": "Gujarat",
    "vapi": "Gujarat",
    "ankleshwar": "Gujarat",

    # Uttar Pradesh
    "noida": "Uttar Pradesh",
    "greater noida": "Uttar Pradesh",
    "lucknow": "Uttar Pradesh",
    "kanpur": "Uttar Pradesh",
    "ghaziabad": "Uttar Pradesh",
    "agra": "Uttar Pradesh",
    "varanasi": "Uttar Pradesh",
    "meerut": "Uttar Pradesh",
    "prayagraj": "Uttar Pradesh",
    "allahabad": "Uttar Pradesh",
    "bareilly": "Uttar Pradesh",
    "aligarh": "Uttar Pradesh",
    "moradabad": "Uttar Pradesh",
    "saharanpur": "Uttar Pradesh",
    "gorakhpur": "Uttar Pradesh",
    "jhansi": "Uttar Pradesh",
    "mathura": "Uttar Pradesh",

    # Delhi / Delhi NCR
    "delhi": "Delhi",
    "new delhi": "Delhi",
    "delhi ncr": "Delhi",
    "central delhi": "Delhi",
    "south delhi": "Delhi",
    "north delhi": "Delhi",
    "west delhi": "Delhi",
    "east delhi": "Delhi",
    "connaught place": "Delhi",
    "dwarka": "Delhi",
    "saket": "Delhi",
    "nehru place": "Delhi",

    # Haryana
    "gurgaon": "Haryana",
    "gurugram": "Haryana",
    "faridabad": "Haryana",
    "panipat": "Haryana",
    "ambala": "Haryana",
    "yamunanagar": "Haryana",
    "rohtak": "Haryana",
    "hisar": "Haryana",
    "karnal": "Haryana",
    "sonipat": "Haryana",
    "panchkula": "Haryana",
    "manesar": "Haryana",
    "bahadurgarh": "Haryana",

    # West Bengal
    "kolkata": "West Bengal",
    "calcutta": "West Bengal",
    "howrah": "West Bengal",
    "salt lake": "West Bengal",
    "new town": "West Bengal",
    "durgapur": "West Bengal",
    "asansol": "West Bengal",
    "siliguri": "West Bengal",
    "kharagpur": "West Bengal",
    "haldia": "West Bengal",
    "bardhaman": "West Bengal",

    # Rajasthan
    "jaipur": "Rajasthan",
    "jodhpur": "Rajasthan",
    "kota": "Rajasthan",
    "bikaner": "Rajasthan",
    "ajmer": "Rajasthan",
    "udaipur": "Rajasthan",
    "bhilwara": "Rajasthan",
    "alwar": "Rajasthan",
    "neemrana": "Rajasthan",

    # Madhya Pradesh
    "indore": "Madhya Pradesh",
    "bhopal": "Madhya Pradesh",
    "jabalpur": "Madhya Pradesh",
    "gwalior": "Madhya Pradesh",
    "ujjain": "Madhya Pradesh",
    "sagar": "Madhya Pradesh",
    "dewas": "Madhya Pradesh",

    # Punjab & Chandigarh
    "chandigarh": "Chandigarh",
    "ludhiana": "Punjab",
    "amritsar": "Punjab",
    "jalandhar": "Punjab",
    "patiala": "Punjab",
    "bathinda": "Punjab",
    "mohali": "Punjab",

    # Odisha
    "bhubaneswar": "Odisha",
    "cuttack": "Odisha",
    "rourkela": "Odisha",
    "berhampur": "Odisha",
    "sambalpur": "Odisha",
    "puri": "Odisha",

    # Bihar
    "patna": "Bihar",
    "gaya": "Bihar",
    "bhagalpur": "Bihar",
    "muzaffarpur": "Bihar",
    "purnia": "Bihar",

    # Assam
    "guwahati": "Assam",
    "silchar": "Assam",
    "dibrugarh": "Assam",
    "jorhat": "Assam",

    # Jharkhand
    "ranchi": "Jharkhand",
    "jamshedpur": "Jharkhand",
    "dhanbad": "Jharkhand",
    "bokaro": "Jharkhand",

    # Chhattisgarh
    "raipur": "Chhattisgarh",
    "bhilai": "Chhattisgarh",
    "bilaspur": "Chhattisgarh",
    "durg": "Chhattisgarh",

    # Uttarakhand
    "dehradun": "Uttarakhand",
    "haridwar": "Uttarakhand",
    "roorkee": "Uttarakhand",
    "rishikesh": "Uttarakhand",
    "haldwani": "Uttarakhand",

    # Goa
    "panaji": "Goa",
    "margao": "Goa",
    "vasco da gama": "Goa",
    "mapusa": "Goa",

    # Himachal Pradesh
    "shimla": "Himachal Pradesh",
    "dharamshala": "Himachal Pradesh",
    "solan": "Himachal Pradesh",
    "baddi": "Himachal Pradesh",

    # Puducherry
    "puducherry": "Puducherry",
    "pondicherry": "Puducherry",

    # Jammu & Kashmir
    "srinagar": "Jammu & Kashmir",
    "jammu": "Jammu & Kashmir",
}

# State to primary urban & tech hiring hubs
STATE_TO_PRIMARY_HUBS: Dict[str, List[str]] = {
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Hosur"],
    "Karnataka": ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Navi Mumbai"],
    "Telangana": ["Hyderabad", "Secunderabad", "Warangal", "Nizamabad"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore"],
    "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Gandhinagar", "Rajkot"],
    "Uttar Pradesh": ["Noida", "Lucknow", "Kanpur", "Ghaziabad", "Varanasi", "Agra"],
    "Delhi": ["Delhi", "New Delhi", "Noida", "Gurgaon"],
    "Haryana": ["Gurgaon", "Faridabad", "Panipat", "Panchkula", "Ambala"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior"],
    "Punjab": ["Chandigarh", "Mohali", "Ludhiana", "Amritsar"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela"],
    "Bihar": ["Patna", "Gaya", "Muzaffarpur"],
    "Assam": ["Guwahati", "Dibrugarh", "Silchar"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee"],
    "Goa": ["Panaji", "Margao", "Vasco da Gama"],
    "Himachal Pradesh": ["Shimla", "Solan", "Dharamshala"],
    "Puducherry": ["Puducherry"],
    "Chandigarh": ["Chandigarh", "Mohali", "Panchkula"],
    "Jammu & Kashmir": ["Srinagar", "Jammu"],
}


class IndiaGeographyResolver:
    """Intelligent Geographic Resolver for all Indian States & Cities."""

    def __init__(self):
        self.state_names_lower = {s.lower(): s for s in ALL_INDIAN_STATES_AND_UTS}
        # Add common aliases
        self.state_names_lower["tamilnadu"] = "Tamil Nadu"
        self.state_names_lower["delhi ncr"] = "Delhi"
        self.state_names_lower["pondicherry"] = "Puducherry"
        self.state_names_lower["kashimr"] = "Jammu & Kashmir"
        self.state_names_lower["j&k"] = "Jammu & Kashmir"
        self.state_names_lower["orissa"] = "Odisha"

    def match_canonical_state(self, input_str: str) -> Optional[str]:
        """Check if an input string is or contains a known Indian state."""
        if not input_str:
            return None
        clean = input_str.strip().lower()
        if clean in self.state_names_lower:
            return self.state_names_lower[clean]

        for s_lower, canonical in self.state_names_lower.items():
            pattern = r'\b' + re.escape(s_lower) + r'\b'
            if re.search(pattern, clean):
                return canonical
        return None

    def resolve_city_and_state(
        self,
        location_raw: str,
        text_context: str = ""
    ) -> Tuple[Optional[str], Optional[str], str]:
        """
        Takes raw location string and job description context,
        and returns: (city, canonical_state, formatted_location_display).
        Example:
          'Coimbatore' -> ('Coimbatore', 'Tamil Nadu', 'Coimbatore, Tamil Nadu')
          'Bangalore'  -> ('Bangalore', 'Karnataka', 'Bangalore, Karnataka')
          'Chennai, TN' -> ('Chennai', 'Tamil Nadu', 'Chennai, Tamil Nadu')
        """
        combined = f"{location_raw or ''} {text_context or ''}".lower()
        
        detected_city: Optional[str] = None
        detected_state: Optional[str] = None

        # 1. Match City First (Highest Precision)
        for city_key, state_val in CITY_TO_STATE_MAP.items():
            pattern = r'\b' + re.escape(city_key) + r'\b'
            if re.search(pattern, combined):
                detected_city = city_key.title()
                detected_state = state_val
                break

        # 2. If no city matched, check for direct State mentions
        if not detected_state:
            detected_state = self.match_canonical_state(location_raw) or self.match_canonical_state(text_context)

        # 3. Format clean display location
        if detected_city and detected_state:
            formatted_loc = f"{detected_city}, {detected_state}"
        elif detected_state:
            formatted_loc = detected_state
        elif detected_city:
            formatted_loc = f"{detected_city}, India"
        else:
            clean_raw = (location_raw or "").replace("<strong>", "").replace("</strong>", "").strip()
            formatted_loc = clean_raw or "India"

        return detected_city, detected_state, formatted_loc

    def get_state_search_hubs(self, state_name: str) -> List[str]:
        """Returns the top search city hubs for a state query to ensure full aggregation."""
        canonical = self.match_canonical_state(state_name)
        if canonical and canonical in STATE_TO_PRIMARY_HUBS:
            return STATE_TO_PRIMARY_HUBS[canonical]
        return [state_name] if state_name else []

    def is_job_in_state(self, job_state: Optional[str], job_location: str, query_state: str) -> bool:
        """Strict verification whether a job belongs to a queried state."""
        canonical_query = self.match_canonical_state(query_state)
        if not canonical_query:
            return True

        if job_state and self.match_canonical_state(job_state) == canonical_query:
            return True

        # Check location string
        loc_city, loc_state, _ = self.resolve_city_and_state(job_location)
        if loc_state and loc_state == canonical_query:
            return True

        return False


india_geography_resolver = IndiaGeographyResolver()
