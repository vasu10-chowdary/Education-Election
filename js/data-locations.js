/**
 * data-locations.js — Comprehensive polling station dataset
 * Covers rural villages, tier-2/tier-3 towns, and major cities across India
 */
'use strict';

var LOCATIONS_DATA = {
  "Andhra Pradesh": {
    districts: {
      "Anantapur": [
        { name: "Anantapur City", type: "city", stations: [{ name: "Govt. High School, Clock Tower", address: "Clock Tower Area, Anantapur 515001", booth: "12/AP-1" }] },
        { name: "Kothapalli", type: "village", stations: [{ name: "Zilla Parishad Primary School", address: "Kothapalli Village, Anantapur Dt.", booth: "87/AP-1" }] },
        { name: "Dharmavaram", type: "town", stations: [{ name: "Municipal High School", address: "Main Road, Dharmavaram 515671", booth: "34/AP-1" }] }
      ],
      "Visakhapatnam": [
        { name: "Visakhapatnam", type: "city", stations: [{ name: "GVMC School, Dwaraka Nagar", address: "Dwaraka Nagar, Vizag 530016", booth: "45/AP-2" }] },
        { name: "Araku Valley", type: "town", stations: [{ name: "Tribal Welfare School", address: "Araku Valley, Vizag Dt.", booth: "112/AP-2" }] },
        { name: "Paderu", type: "village", stations: [{ name: "Mandal Parishad School", address: "Paderu, Vizag Dt.", booth: "98/AP-2" }] }
      ],
      "Guntur": [
        { name: "Guntur", type: "city", stations: [{ name: "AMC High School, Brodipet", address: "Brodipet, Guntur 522002", booth: "23/AP-3" }] },
        { name: "Mangalagiri", type: "town", stations: [{ name: "Govt. School, Mangalagiri", address: "Mangalagiri, Guntur Dt.", booth: "56/AP-3" }] },
        { name: "Pedakakani", type: "village", stations: [{ name: "Primary School, Pedakakani", address: "Pedakakani Village, Guntur Dt.", booth: "78/AP-3" }] }
      ]
    }
  },
  "Bihar": {
    districts: {
      "Patna": [
        { name: "Patna", type: "city", stations: [{ name: "Govt. High School, Bankipore", address: "Bankipore, Patna 800001", booth: "15/BR-1" }] },
        { name: "Danapur", type: "town", stations: [{ name: "Middle School, Danapur", address: "Danapur, Patna Dt.", booth: "67/BR-1" }] },
        { name: "Khagaul", type: "village", stations: [{ name: "Panchayat Bhawan", address: "Khagaul, Patna Dt.", booth: "89/BR-1" }] }
      ],
      "Gaya": [
        { name: "Gaya", type: "city", stations: [{ name: "Town High School", address: "Station Road, Gaya 823001", booth: "22/BR-2" }] },
        { name: "Bodh Gaya", type: "town", stations: [{ name: "Primary School, Bodh Gaya", address: "Bodh Gaya, Gaya Dt.", booth: "44/BR-2" }] },
        { name: "Tekari", type: "village", stations: [{ name: "Panchayat School, Tekari", address: "Tekari, Gaya Dt.", booth: "91/BR-2" }] }
      ]
    }
  },
  "Delhi": {
    districts: {
      "New Delhi": [
        { name: "New Delhi", type: "city", stations: [
          { name: "Govt. Boys Sr. Sec. School, Karol Bagh", address: "Karol Bagh, New Delhi 110005", booth: "45/DL-3" },
          { name: "Sarvodaya Vidyalaya, Rajendra Nagar", address: "Rajendra Nagar, New Delhi 110060", booth: "46/DL-4" }
        ]},
        { name: "Dwarka", type: "town", stations: [{ name: "Kendriya Vidyalaya, Dwarka", address: "Sector 6, Dwarka, Delhi 110075", booth: "78/DL-5" }] }
      ],
      "South Delhi": [
        { name: "Mehrauli", type: "town", stations: [{ name: "MCD Primary School", address: "Mehrauli, Delhi 110030", booth: "55/DL-6" }] },
        { name: "Tughlaqabad Village", type: "village", stations: [{ name: "Govt. School, Tughlaqabad", address: "Tughlaqabad Village, Delhi", booth: "33/DL-7" }] }
      ]
    }
  },
  "Gujarat": {
    districts: {
      "Ahmedabad": [
        { name: "Ahmedabad", type: "city", stations: [{ name: "AMC School, Maninagar", address: "Maninagar, Ahmedabad 380008", booth: "12/GJ-1" }] },
        { name: "Sanand", type: "town", stations: [{ name: "Taluka School, Sanand", address: "Sanand, Ahmedabad Dt.", booth: "56/GJ-1" }] },
        { name: "Bavla", type: "village", stations: [{ name: "Gram Panchayat Hall", address: "Bavla, Ahmedabad Dt.", booth: "78/GJ-1" }] }
      ],
      "Kutch": [
        { name: "Bhuj", type: "city", stations: [{ name: "Municipality School, Bhuj", address: "Bhuj, Kutch 370001", booth: "23/GJ-2" }] },
        { name: "Mandvi", type: "town", stations: [{ name: "Primary School, Mandvi", address: "Mandvi, Kutch Dt.", booth: "45/GJ-2" }] },
        { name: "Hodka", type: "village", stations: [{ name: "Community Hall, Hodka", address: "Hodka Village, Kutch Dt.", booth: "67/GJ-2" }] }
      ]
    }
  },
  "Karnataka": {
    districts: {
      "Bengaluru Urban": [
        { name: "Bengaluru", type: "city", stations: [
          { name: "BBMP School, Koramangala", address: "Koramangala, Bengaluru 560034", booth: "34/KA-1" },
          { name: "Kendriya Vidyalaya, Sadashivanagar", address: "Sadashivanagar, Bengaluru 560080", booth: "15/KA-1" }
        ]},
        { name: "Yelahanka", type: "town", stations: [{ name: "Govt. School, Yelahanka", address: "Yelahanka, Bengaluru 560064", booth: "56/KA-1" }] }
      ],
      "Mysuru": [
        { name: "Mysuru", type: "city", stations: [{ name: "Govt. School, Saraswathipuram", address: "Saraswathipuram, Mysuru 570009", booth: "23/KA-2" }] },
        { name: "Nanjangud", type: "town", stations: [{ name: "Taluk School, Nanjangud", address: "Nanjangud, Mysuru Dt.", booth: "45/KA-2" }] },
        { name: "Hedathale", type: "village", stations: [{ name: "Gram Panchayat School", address: "Hedathale, Mysuru Dt.", booth: "67/KA-2" }] }
      ]
    }
  },
  "Kerala": {
    districts: {
      "Thiruvananthapuram": [
        { name: "Thiruvananthapuram", type: "city", stations: [{ name: "Govt. Model School, Thycaud", address: "Thycaud, Trivandrum 695014", booth: "11/KL-1" }] },
        { name: "Neyyattinkara", type: "town", stations: [{ name: "Govt. High School, Neyyattinkara", address: "Neyyattinkara, TVM Dt.", booth: "33/KL-1" }] },
        { name: "Vellanad", type: "village", stations: [{ name: "LP School, Vellanad", address: "Vellanad, TVM Dt.", booth: "55/KL-1" }] }
      ],
      "Wayanad": [
        { name: "Kalpetta", type: "town", stations: [{ name: "Govt. School, Kalpetta", address: "Kalpetta, Wayanad 673121", booth: "22/KL-2" }] },
        { name: "Mananthavady", type: "town", stations: [{ name: "High School, Mananthavady", address: "Mananthavady, Wayanad Dt.", booth: "44/KL-2" }] },
        { name: "Thirunelli", type: "village", stations: [{ name: "Tribal School, Thirunelli", address: "Thirunelli, Wayanad Dt.", booth: "66/KL-2" }] }
      ]
    }
  },
  "Madhya Pradesh": {
    districts: {
      "Bhopal": [
        { name: "Bhopal", type: "city", stations: [{ name: "Govt. Excellence School, New Market", address: "New Market, Bhopal 462003", booth: "12/MP-1" }] },
        { name: "Berasia", type: "town", stations: [{ name: "Middle School, Berasia", address: "Berasia, Bhopal Dt.", booth: "45/MP-1" }] },
        { name: "Ratibad", type: "village", stations: [{ name: "Primary School, Ratibad", address: "Ratibad, Bhopal Dt.", booth: "78/MP-1" }] }
      ],
      "Indore": [
        { name: "Indore", type: "city", stations: [{ name: "Govt. School, Rajwada", address: "Rajwada, Indore 452002", booth: "23/MP-2" }] },
        { name: "Mhow", type: "town", stations: [{ name: "Cantonment School, Mhow", address: "Mhow, Indore Dt.", booth: "56/MP-2" }] }
      ]
    }
  },
  "Maharashtra": {
    districts: {
      "Mumbai": [
        { name: "Mumbai", type: "city", stations: [
          { name: "Municipal School No. 4, Bandra", address: "Bandra West, Mumbai 400050", booth: "102/MH-1" },
          { name: "BMC School, Andheri East", address: "Andheri East, Mumbai 400069", booth: "78/MH-1" }
        ]}
      ],
      "Pune": [
        { name: "Pune", type: "city", stations: [{ name: "PMC School, Shivajinagar", address: "Shivajinagar, Pune 411005", booth: "34/MH-2" }] },
        { name: "Junnar", type: "town", stations: [{ name: "Taluka School, Junnar", address: "Junnar, Pune Dt.", booth: "67/MH-2" }] },
        { name: "Otur", type: "village", stations: [{ name: "ZP School, Otur", address: "Otur, Pune Dt.", booth: "89/MH-2" }] }
      ],
      "Nashik": [
        { name: "Nashik", type: "city", stations: [{ name: "Municipal School, Panchavati", address: "Panchavati, Nashik 422003", booth: "12/MH-3" }] },
        { name: "Trimbakeshwar", type: "town", stations: [{ name: "Primary School, Trimbak", address: "Trimbakeshwar, Nashik Dt.", booth: "45/MH-3" }] },
        { name: "Surgana", type: "village", stations: [{ name: "Tribal School, Surgana", address: "Surgana, Nashik Dt.", booth: "78/MH-3" }] }
      ]
    }
  },
  "Rajasthan": {
    districts: {
      "Jaipur": [
        { name: "Jaipur", type: "city", stations: [{ name: "Govt. School, Johri Bazaar", address: "Johri Bazaar, Jaipur 302003", booth: "15/RJ-1" }] },
        { name: "Amber", type: "town", stations: [{ name: "Panchayat School, Amber", address: "Amber, Jaipur Dt.", booth: "45/RJ-1" }] },
        { name: "Bagru", type: "village", stations: [{ name: "Primary School, Bagru", address: "Bagru, Jaipur Dt.", booth: "67/RJ-1" }] }
      ],
      "Jodhpur": [
        { name: "Jodhpur", type: "city", stations: [{ name: "Govt. School, Clock Tower", address: "Clock Tower Area, Jodhpur 342001", booth: "23/RJ-2" }] },
        { name: "Osian", type: "town", stations: [{ name: "Middle School, Osian", address: "Osian, Jodhpur Dt.", booth: "56/RJ-2" }] },
        { name: "Bap", type: "village", stations: [{ name: "Gram Panchayat Hall, Bap", address: "Bap Village, Jodhpur Dt.", booth: "89/RJ-2" }] }
      ]
    }
  },
  "Tamil Nadu": {
    districts: {
      "Chennai": [
        { name: "Chennai", type: "city", stations: [
          { name: "Corporation School, T. Nagar", address: "T. Nagar, Chennai 600017", booth: "89/TN-1" },
          { name: "Govt. School, Anna Nagar", address: "Anna Nagar, Chennai 600040", booth: "34/TN-1" }
        ]}
      ],
      "Madurai": [
        { name: "Madurai", type: "city", stations: [{ name: "Corporation School, Meenakshi Amman", address: "Near Meenakshi Temple, Madurai 625001", booth: "12/TN-2" }] },
        { name: "Melur", type: "town", stations: [{ name: "Panchayat Union School, Melur", address: "Melur, Madurai Dt.", booth: "45/TN-2" }] },
        { name: "T. Kallupatti", type: "village", stations: [{ name: "Primary School, T. Kallupatti", address: "T. Kallupatti, Madurai Dt.", booth: "78/TN-2" }] }
      ],
      "Coimbatore": [
        { name: "Coimbatore", type: "city", stations: [{ name: "Corporation School, RS Puram", address: "RS Puram, Coimbatore 641002", booth: "23/TN-3" }] },
        { name: "Pollachi", type: "town", stations: [{ name: "Govt. School, Pollachi", address: "Pollachi, Coimbatore Dt.", booth: "56/TN-3" }] },
        { name: "Valparai", type: "village", stations: [{ name: "Estate School, Valparai", address: "Valparai, Coimbatore Dt.", booth: "89/TN-3" }] }
      ]
    }
  },
  "Telangana": {
    districts: {
      "Hyderabad": [
        { name: "Hyderabad", type: "city", stations: [
          { name: "Govt. School, Banjara Hills", address: "Banjara Hills, Hyderabad 500034", booth: "67/TS-1" },
          { name: "GHMC School, Ameerpet", address: "Ameerpet, Hyderabad 500016", booth: "45/TS-1" }
        ]}
      ],
      "Warangal": [
        { name: "Warangal", type: "city", stations: [{ name: "Govt. School, Hanamkonda", address: "Hanamkonda, Warangal 506001", booth: "23/TS-2" }] },
        { name: "Jangaon", type: "town", stations: [{ name: "ZP School, Jangaon", address: "Jangaon, Warangal Dt.", booth: "56/TS-2" }] },
        { name: "Palakurthi", type: "village", stations: [{ name: "Primary School, Palakurthi", address: "Palakurthi, Warangal Dt.", booth: "89/TS-2" }] }
      ],
      "Nizamabad": [
        { name: "Nizamabad", type: "city", stations: [{ name: "Municipal School, Nizamabad", address: "Nizamabad 503001", booth: "12/TS-3" }] },
        { name: "Bodhan", type: "town", stations: [{ name: "Govt. School, Bodhan", address: "Bodhan, Nizamabad Dt.", booth: "34/TS-3" }] },
        { name: "Dichpalli", type: "village", stations: [{ name: "Mandal School, Dichpalli", address: "Dichpalli, Nizamabad Dt.", booth: "56/TS-3" }] }
      ]
    }
  },
  "Uttar Pradesh": {
    districts: {
      "Lucknow": [
        { name: "Lucknow", type: "city", stations: [{ name: "Govt. Inter College, Hazratganj", address: "Hazratganj, Lucknow 226001", booth: "15/UP-1" }] },
        { name: "Mohanlalganj", type: "town", stations: [{ name: "Primary School, Mohanlalganj", address: "Mohanlalganj, Lucknow Dt.", booth: "45/UP-1" }] },
        { name: "Kakori", type: "village", stations: [{ name: "Gram Sabha Hall, Kakori", address: "Kakori, Lucknow Dt.", booth: "67/UP-1" }] }
      ],
      "Varanasi": [
        { name: "Varanasi", type: "city", stations: [{ name: "Govt. School, Dashashwamedh", address: "Near Dashashwamedh Ghat, Varanasi 221001", booth: "23/UP-2" }] },
        { name: "Ramnagar", type: "town", stations: [{ name: "Block School, Ramnagar", address: "Ramnagar, Varanasi Dt.", booth: "56/UP-2" }] },
        { name: "Sarnath", type: "village", stations: [{ name: "Primary School, Sarnath", address: "Sarnath, Varanasi Dt.", booth: "89/UP-2" }] }
      ]
    }
  },
  "West Bengal": {
    districts: {
      "Kolkata": [
        { name: "Kolkata", type: "city", stations: [{ name: "KMC School, Park Street", address: "Park Street, Kolkata 700016", booth: "12/WB-1" }] },
        { name: "Baruipur", type: "town", stations: [{ name: "High School, Baruipur", address: "Baruipur, South 24 Parganas", booth: "45/WB-1" }] },
        { name: "Sonarpur", type: "village", stations: [{ name: "Primary School, Sonarpur", address: "Sonarpur, South 24 Parganas", booth: "67/WB-1" }] }
      ],
      "Darjeeling": [
        { name: "Darjeeling", type: "town", stations: [{ name: "Govt. School, Mall Road", address: "Mall Road, Darjeeling 734101", booth: "23/WB-2" }] },
        { name: "Kurseong", type: "town", stations: [{ name: "High School, Kurseong", address: "Kurseong, Darjeeling Dt.", booth: "56/WB-2" }] },
        { name: "Mirik", type: "village", stations: [{ name: "Primary School, Mirik", address: "Mirik, Darjeeling Dt.", booth: "89/WB-2" }] }
      ]
    }
  },
  "Assam": {
    districts: {
      "Kamrup": [
        { name: "Guwahati", type: "city", stations: [{ name: "Govt. School, Paltan Bazaar", address: "Paltan Bazaar, Guwahati 781008", booth: "12/AS-1" }] },
        { name: "Hajo", type: "town", stations: [{ name: "ME School, Hajo", address: "Hajo, Kamrup Dt.", booth: "34/AS-1" }] },
        { name: "Boko", type: "village", stations: [{ name: "LP School, Boko", address: "Boko, Kamrup Dt.", booth: "56/AS-1" }] }
      ]
    }
  },
  "Jharkhand": {
    districts: {
      "Ranchi": [
        { name: "Ranchi", type: "city", stations: [{ name: "Govt. School, Main Road", address: "Main Road, Ranchi 834001", booth: "12/JH-1" }] },
        { name: "Bundu", type: "town", stations: [{ name: "Middle School, Bundu", address: "Bundu, Ranchi Dt.", booth: "34/JH-1" }] },
        { name: "Tamar", type: "village", stations: [{ name: "Primary School, Tamar", address: "Tamar, Ranchi Dt.", booth: "56/JH-1" }] }
      ]
    }
  },
  "Odisha": {
    districts: {
      "Khordha": [
        { name: "Bhubaneswar", type: "city", stations: [{ name: "Govt. School, Saheed Nagar", address: "Saheed Nagar, Bhubaneswar 751007", booth: "12/OD-1" }] },
        { name: "Jatni", type: "town", stations: [{ name: "High School, Jatni", address: "Jatni, Khordha Dt.", booth: "34/OD-1" }] },
        { name: "Balipatna", type: "village", stations: [{ name: "Primary School, Balipatna", address: "Balipatna, Khordha Dt.", booth: "56/OD-1" }] }
      ]
    }
  },
  "Punjab": {
    districts: {
      "Amritsar": [
        { name: "Amritsar", type: "city", stations: [{ name: "Govt. School, Hall Gate", address: "Hall Gate, Amritsar 143001", booth: "12/PB-1" }] },
        { name: "Ajnala", type: "town", stations: [{ name: "High School, Ajnala", address: "Ajnala, Amritsar Dt.", booth: "34/PB-1" }] },
        { name: "Lopoke", type: "village", stations: [{ name: "Primary School, Lopoke", address: "Lopoke, Amritsar Dt.", booth: "56/PB-1" }] }
      ]
    }
  },
  "Chhattisgarh": {
    districts: {
      "Raipur": [
        { name: "Raipur", type: "city", stations: [{ name: "Govt. School, Malviya Nagar", address: "Malviya Nagar, Raipur 492001", booth: "12/CG-1" }] },
        { name: "Abhanpur", type: "town", stations: [{ name: "Middle School, Abhanpur", address: "Abhanpur, Raipur Dt.", booth: "34/CG-1" }] },
        { name: "Aarang", type: "village", stations: [{ name: "Panchayat Hall, Aarang", address: "Aarang, Raipur Dt.", booth: "56/CG-1" }] }
      ]
    }
  }
};

// Helper to get all state names
function getStateNames() {
  return Object.keys(LOCATIONS_DATA).sort();
}

// Helper to get districts for a state
function getDistricts(state) {
  var data = LOCATIONS_DATA[state];
  return data ? Object.keys(data.districts).sort() : [];
}

// Search locations by name within a state/district
function searchLocations(query, state, district) {
  var results = [];
  var q = (query || '').toLowerCase().trim();
  var states = state ? [state] : Object.keys(LOCATIONS_DATA);

  for (var s = 0; s < states.length; s++) {
    var stateData = LOCATIONS_DATA[states[s]];
    if (!stateData) continue;
    var dists = district ? [district] : Object.keys(stateData.districts);
    for (var d = 0; d < dists.length; d++) {
      var locations = stateData.districts[dists[d]];
      if (!locations) continue;
      for (var l = 0; l < locations.length; l++) {
        var loc = locations[l];
        if (!q || loc.name.toLowerCase().indexOf(q) !== -1) {
          results.push({ state: states[s], district: dists[d], name: loc.name, type: loc.type, stations: loc.stations });
        }
      }
    }
  }
  return results;
}

// District-level fallback
function getDistrictFallback(state, district) {
  var stateData = LOCATIONS_DATA[state];
  if (!stateData || !stateData.districts[district]) return null;
  var allStations = [];
  var locations = stateData.districts[district];
  for (var i = 0; i < locations.length; i++) {
    allStations.push({ locationName: locations[i].name, type: locations[i].type, stations: locations[i].stations });
  }
  return { state: state, district: district, locations: allStations };
}
