const sriLankaDisasterData = {

  landslide: {
    "Kandy": {
      risk: "VERY HIGH",
      rainfall24h: 2,
      rainfall3d: 3,
      redDS: ["Meda Dumbara","Patha Dumbara","Ganga Ihala Korale","Ududumbara"],
      pastBlockedRoads: ["Colombo-Kandy Road (Kadugannawa)","Kandy–Nuwara Eliya Road"],
      safePlaces: ["Kandy Town","Schools","Temples"]
    },
    "Nuwara Eliya": {
      risk: "VERY HIGH",
      rainfall24h: 75,
      rainfall3d: 150,
      redDS: ["Walapane","Hanguranketha","Ambagamuwa"],
      pastBlockedRoads: ["Nuwara Eliya–Hatton Road","Talawakele Road"],
      safePlaces: ["Town Centers","Public Schools"]
    },
    "Badulla": {
      risk: "VERY HIGH",
      rainfall24h: 75,
      rainfall3d: 150,
      redDS: ["Passara","Lunugala","Hali Ela"],
      pastBlockedRoads: ["Ella–Passara Road","Koslanda–Poonagala Road"],
      safePlaces: ["Badulla Town","Schools"]
    },
    "Matale": { risk: "HIGH", rainfall24h: 75, rainfall3d: 150, redDS: ["Rattota","Ukuwela"], pastBlockedRoads: ["Galewela–A6 Road"], safePlaces: ["Town Centers"] },
    "Kegalle": { risk: "HIGH", rainfall24h: 100, rainfall3d: 200, redDS: ["Aranayaka","Bulathkohupitiya"], pastBlockedRoads: ["Kegalle–Deraniyagala Road"], safePlaces: ["Schools","Temples"] },
    "Ratnapura": { risk: "HIGH", rainfall24h: 100, rainfall3d: 200, redDS: ["Elapatha","Nivithigala"], pastBlockedRoads: ["Ratnapura–Kalawana Road"], safePlaces: ["Town Areas"] },
    "Kalutara": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Bulathsinhala"], pastBlockedRoads: ["Kalawana Road"], safePlaces: ["Public Buildings"] },
    "Galle": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Nagoda"], pastBlockedRoads: ["Galle–Udugama Road"], safePlaces: ["Schools"] },
    "Matara": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Pitabeddara"], pastBlockedRoads: ["Akuressa Roads"], safePlaces: ["Town Centers"] },
    "Hambantota": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: [], pastBlockedRoads: [], safePlaces: ["Public Halls"] },
    "Colombo": { risk: "LOW", rainfall24h: 125, rainfall3d: 250 },
    "Gampaha": { risk: "LOW", rainfall24h: 125, rainfall3d: 250 },
    "Kurunegala": { risk: "LOW", rainfall24h: 125, rainfall3d: 250 },
    "Puttalam": { risk: "LOW", rainfall24h: 125, rainfall3d: 250 },
    "Anuradhapura": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Polonnaruwa": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Trincomalee": { risk: "VERY LOW", rainfall24h: 1, rainfall3d: 2 },
    "Batticaloa": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Ampara": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Jaffna": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Kilinochchi": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Mannar": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Mullaitivu": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 },
    "Vavuniya": { risk: "VERY LOW", rainfall24h: 150, rainfall3d: 300 }
  },

  flood: {
    "Colombo": { risk: "VERY HIGH", rainfall24h: 100, rainfall3d: 200, redDS: ["Kolonnawa","Kaduwela","Seethawaka"], pastBlockedRoads: ["Low Level Road","Baseline Road"], safePlaces: ["Schools","Public Buildings"] },
    "Gampaha": { risk: "VERY HIGH", rainfall24h: 100, rainfall3d: 200, redDS: ["Biyagama","Dompe"], pastBlockedRoads: ["Negombo Road","Kirindiwela Road"], safePlaces: ["Schools"] },
    "Kalutara": { risk: "VERY HIGH", rainfall24h: 125, rainfall3d: 250, redDS: ["Bulathsinhala","Mathugama"], pastBlockedRoads: ["Kalawana Road"], safePlaces: ["Town Halls"] },
    "Galle": { risk: "HIGH", rainfall24h: 125, rainfall3d: 200, redDS: ["Nagoda"], pastBlockedRoads: ["Galle–Udugama Road"], safePlaces: ["Schools"] },
    "Matara": { risk: "HIGH", rainfall24h: 125, rainfall3d: 200, redDS: ["Pitabeddara"], pastBlockedRoads: ["Akuressa Road"], safePlaces: ["Schools"] },
    "Ratnapura": { risk: "HIGH", rainfall24h: 125, rainfall3d: 250, redDS: ["Elapatha","Nivithigala"], pastBlockedRoads: ["Ratnapura–Kalawana Road"], safePlaces: ["Town Centers"] },
    "Kegalle": { risk: "HIGH", rainfall24h: 125, rainfall3d: 250, redDS: ["Deraniyagala"], pastBlockedRoads: ["Kegalle–Deraniyagala Road"], safePlaces: ["Schools"] },
    "Kandy": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Harispattuwa"], pastBlockedRoads: ["Katugastota Road"], safePlaces: ["Schools","Temples"] },
    "Kurunegala": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Rideegama"], pastBlockedRoads: ["Nikaweratiya Road"], safePlaces: ["Public Buildings"] },
    "Puttalam": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Wennappuwa"], pastBlockedRoads: ["Chilaw Road"], safePlaces: ["Schools"] },
    "Hambantota": { risk: "MEDIUM", rainfall24h: 125, rainfall3d: 200, redDS: ["Tangalle"], pastBlockedRoads: ["Tissamaharama Road"], safePlaces: ["Public Halls"] },
    "Anuradhapura": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Nachchaduwa"], pastBlockedRoads: ["Anuradhapura–Kekirawa Road"], safePlaces: ["Schools"] },
    "Polonnaruwa": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Hingurakgoda"], pastBlockedRoads: ["Polonnaruwa–Dimbulagala Road"], safePlaces: ["Schools"] },
    "Batticaloa": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Eravur"], pastBlockedRoads: ["Batticaloa–Kaluwanchikudy Road"], safePlaces: ["Schools"] },
    "Ampara": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Samanthurai"], pastBlockedRoads: ["Ampara–Kalmunai Road"], safePlaces: ["Schools"] },
    "Trincomalee": { risk: "MEDIUM", rainfall24h: 100, rainfall3d: 200, redDS: ["Kantale"], pastBlockedRoads: ["Trincomalee–Kantale Road"], safePlaces: ["Schools"] },
    "Jaffna": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: ["Valikamam"], pastBlockedRoads: ["Palaly Road"], safePlaces: ["Public Buildings"] },
    "Kilinochchi": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: ["Poonakary"], pastBlockedRoads: ["A9 Road (Low areas)"], safePlaces: ["Schools"] },
    "Mannar": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: ["Madhu"], pastBlockedRoads: ["Mannar–Madhu Road"], safePlaces: ["Public Halls"] },
    "Mullaitivu": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: ["Oddusuddan"], pastBlockedRoads: ["Mullaitivu–Puthukkudiyiruppu Road"], safePlaces: ["Schools"] },
    "Vavuniya": { risk: "LOW", rainfall24h: 125, rainfall3d: 250, redDS: ["Vavuniya South"], pastBlockedRoads: ["Vavuniya–Omanthai Road"], safePlaces: ["Public Buildings"] }
  },

  emergencyContacts: {
    disasterManagement: "117",
    fireDept: "118",
    police: "119",
    ambulance: "110"
  }

};

module.exports = sriLankaDisasterData;
