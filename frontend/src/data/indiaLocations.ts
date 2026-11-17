/**
 * India Locations Database & Discovery Helpers
 * Covers all 28 States, 8 Union Territories, Tier-1, Tier-2, and Tier-3 cities.
 */

export interface StateLocation {
  name: string;
  code: string;
  type: "state" | "ut";
  capital: string;
  popularCities: string[];
}

export const INDIAN_STATES_AND_UTS: StateLocation[] = [
  // ── 28 States ────────────────────────────────────────────────────────
  {
    name: "Tamil Nadu",
    code: "TN",
    type: "state",
    capital: "Chennai",
    popularCities: ["Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli (Trichy)", "Tirunelveli", "Erode", "Vellore", "Dharmapuri", "Thanjavur", "Dindigul", "Nagercoil"],
  },
  {
    name: "Karnataka",
    code: "KA",
    type: "state",
    capital: "Bengaluru",
    popularCities: ["Bengaluru (Bangalore)", "Mysuru (Mysore)", "Mangaluru (Mangalore)", "Hubli-Dharwad", "Belagavi", "Shivamogga", "Tumakuru", "Udupi", "Gulbarga"],
  },
  {
    name: "Maharashtra",
    code: "MH",
    type: "state",
    capital: "Mumbai",
    popularCities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Aurangabad (Chhatrapati Sambhajinagar)", "Navi Mumbai", "Solapur", "Kolhapur", "Amravati"],
  },
  {
    name: "Telangana",
    code: "TG",
    type: "state",
    capital: "Hyderabad",
    popularCities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar", "Ramagundam", "Secunderabad"],
  },
  {
    name: "Andhra Pradesh",
    code: "AP",
    type: "state",
    capital: "Amaravati",
    popularCities: ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool", "Tirupati", "Rajahmundry", "Kakinada"],
  },
  {
    name: "Kerala",
    code: "KL",
    type: "state",
    capital: "Thiruvananthapuram",
    popularCities: ["Kochi (Cochin)", "Thiruvananthapuram (Trivandrum)", "Kozhikode (Calicut)", "Thrissur", "Kollam", "Palakkad", "Kannur", "Alappuzha", "Kottayam"],
  },
  {
    name: "Gujarat",
    code: "GJ",
    type: "state",
    capital: "Gandhinagar",
    popularCities: ["Ahmedabad", "Surat", "Vadodara (Baroda)", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Junagadh"],
  },
  {
    name: "Uttar Pradesh",
    code: "UP",
    type: "state",
    capital: "Lucknow",
    popularCities: ["Noida", "Greater Noida", "Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Prayagraj (Allahabad)", "Meerut", "Bareilly", "Aligarh", "Gorakhpur"],
  },
  {
    name: "Delhi NCR",
    code: "DL",
    type: "ut",
    capital: "New Delhi",
    popularCities: ["New Delhi", "Central Delhi", "South Delhi", "North Delhi", "Noida", "Gurgaon (Gurugram)", "Faridabad", "Ghaziabad"],
  },
  {
    name: "Haryana",
    code: "HR",
    type: "state",
    capital: "Chandigarh",
    popularCities: ["Gurugram (Gurgaon)", "Faridabad", "Panipat", "Ambala", "Karnal", "Hisar", "Rohtak", "Sonipat", "Panchkula"],
  },
  {
    name: "West Bengal",
    code: "WB",
    type: "state",
    capital: "Kolkata",
    popularCities: ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol", "Kharagpur", "Bardhaman", "Malda"],
  },
  {
    name: "Rajasthan",
    code: "RJ",
    type: "state",
    capital: "Jaipur",
    popularCities: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara", "Alwar"],
  },
  {
    name: "Madhya Pradesh",
    code: "MP",
    type: "state",
    capital: "Bhopal",
    popularCities: ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas", "Satna"],
  },
  {
    name: "Punjab",
    code: "PB",
    type: "state",
    capital: "Chandigarh",
    popularCities: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda", "Mohali (SAS Nagar)", "Hoshiarpur"],
  },
  {
    name: "Odisha",
    code: "OD",
    type: "state",
    capital: "Bhubaneswar",
    popularCities: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur", "Puri", "Balasore"],
  },
  {
    name: "Bihar",
    code: "BR",
    type: "state",
    capital: "Patna",
    popularCities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Darbhanga", "Bihar Sharif"],
  },
  {
    name: "Assam",
    code: "AS",
    type: "state",
    capital: "Dispur",
    popularCities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon", "Tinsukia", "Tezpur"],
  },
  {
    name: "Chhattisgarh",
    code: "CG",
    type: "state",
    capital: "Raipur",
    popularCities: ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Rajnandgaon"],
  },
  {
    name: "Jharkhand",
    code: "JH",
    type: "state",
    capital: "Ranchi",
    popularCities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", "Hazaribagh"],
  },
  {
    name: "Uttarakhand",
    code: "UK",
    type: "state",
    capital: "Dehradun",
    popularCities: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rishikesh", "Nainital"],
  },
  {
    name: "Himachal Pradesh",
    code: "HP",
    type: "state",
    capital: "Shimla",
    popularCities: ["Shimla", "Dharamshala", "Solan", "Mandi", "Baddi", "Kullu", "Manali"],
  },
  {
    name: "Goa",
    code: "GA",
    type: "state",
    capital: "Panaji",
    popularCities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
  },
  {
    name: "Tripura",
    code: "TR",
    type: "state",
    capital: "Agartala",
    popularCities: ["Agartala", "Dharmanagar", "Udaipur", "Kailashahar"],
  },
  {
    name: "Manipur",
    code: "MN",
    type: "state",
    capital: "Imphal",
    popularCities: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"],
  },
  {
    name: "Meghalaya",
    code: "ML",
    type: "state",
    capital: "Shillong",
    popularCities: ["Shillong", "Tura", "Jowai", "Nongpoh"],
  },
  {
    name: "Nagaland",
    code: "NL",
    type: "state",
    capital: "Kohima",
    popularCities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang"],
  },
  {
    name: "Arunachal Pradesh",
    code: "AR",
    type: "state",
    capital: "Itanagar",
    popularCities: ["Itanagar", "Naharlagun", "Pasighat", "Tawang"],
  },
  {
    name: "Mizoram",
    code: "MZ",
    type: "state",
    capital: "Aizawl",
    popularCities: ["Aizawl", "Lunglei", "Champhai", "Serchhip"],
  },
  {
    name: "Sikkim",
    code: "SK",
    type: "state",
    capital: "Gangtok",
    popularCities: ["Gangtok", "Namchi", "Gyalshing", "Mangan"],
  },
  // ── Union Territories ────────────────────────────────────────────────
  {
    name: "Chandigarh",
    code: "CH",
    type: "ut",
    capital: "Chandigarh",
    popularCities: ["Chandigarh", "Mohali (Adj)", "Panchkula (Adj)"],
  },
  {
    name: "Jammu and Kashmir",
    code: "JK",
    type: "ut",
    capital: "Srinagar / Jammu",
    popularCities: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur"],
  },
  {
    name: "Puducherry",
    code: "PY",
    type: "ut",
    capital: "Pondicherry",
    popularCities: ["Pondicherry", "Karaikal", "Mahe", "Yanam"],
  },
  {
    name: "Ladakh",
    code: "LA",
    type: "ut",
    capital: "Leh",
    popularCities: ["Leh", "Kargil"],
  },
  {
    name: "Andaman and Nicobar Islands",
    code: "AN",
    type: "ut",
    capital: "Port Blair",
    popularCities: ["Port Blair", "Havelock Island", "Diglipur"],
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    code: "DN",
    type: "ut",
    capital: "Daman",
    popularCities: ["Daman", "Diu", "Silvassa"],
  },
  {
    name: "Lakshadweep",
    code: "LD",
    type: "ut",
    capital: "Kavaratti",
    popularCities: ["Kavaratti", "Agatti", "Andrott"],
  },
];

export interface PopularLocationChip {
  label: string;
  value: string;
  type: "all" | "remote" | "metro" | "tier2" | "state";
  icon?: string;
}

export const POPULAR_LOCATIONS: PopularLocationChip[] = [
  { label: "All India", value: "India", type: "all" },
  { label: "Remote in India", value: "Remote", type: "remote" },
  { label: "Chennai", value: "Chennai", type: "metro" },
  { label: "Bengaluru", value: "Bangalore", type: "metro" },
  { label: "Hyderabad", value: "Hyderabad", type: "metro" },
  { label: "Mumbai", value: "Mumbai", type: "metro" },
  { label: "Delhi NCR", value: "Delhi", type: "metro" },
  { label: "Pune", value: "Pune", type: "metro" },
  { label: "Coimbatore", value: "Coimbatore", type: "tier2" },
  { label: "Kochi", value: "Kochi", type: "tier2" },
  { label: "Kolkata", value: "Kolkata", type: "metro" },
  { label: "Ahmedabad", value: "Ahmedabad", type: "metro" },
  { label: "Jaipur", value: "Jaipur", type: "tier2" },
  { label: "Chandigarh", value: "Chandigarh", type: "tier2" },
  { label: "Indore", value: "Indore", type: "tier2" },
  { label: "Lucknow", value: "Lucknow", type: "tier2" },
  { label: "Madurai", value: "Madurai", type: "tier2" },
  { label: "Bhubaneswar", value: "Bhubaneswar", type: "tier2" },
  { label: "Visakhapatnam", value: "Visakhapatnam", type: "tier2" },
];

/**
 * Filter autocomplete locations given a user search term
 */
export function searchIndianLocations(query: string): string[] {
  if (!query || query.trim().length === 0) {
    return ["India", "Remote in India", "Chennai", "Bengaluru", "Hyderabad", "Mumbai", "Delhi NCR", "Pune", "Coimbatore"];
  }

  const clean = query.toLowerCase().trim();
  const results: Set<string> = new Set();

  if ("remote".includes(clean) || "work from home".includes(clean) || "wfh".includes(clean)) {
    results.add("Remote in India");
  }

  if ("india".includes(clean) || "all india".includes(clean)) {
    results.add("All India");
  }

  // Check state names
  for (const st of INDIAN_STATES_AND_UTS) {
    if (st.name.toLowerCase().includes(clean)) {
      results.add(st.name);
    }
    for (const city of st.popularCities) {
      if (city.toLowerCase().includes(clean)) {
        results.add(`${city}, ${st.name}`);
      }
    }
  }

  return Array.from(results).slice(0, 10);
}
