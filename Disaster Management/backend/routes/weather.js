const express = require("express");
const axios = require("axios");
const router = express.Router();
const disasterData = require("../data/sriLankaDisasterData");

const API_KEY = "eb2930c03d3e7bbb7130b1329e049074"; 


const districtMap = {
  "කෑන්ඩි": "Kandy",
  "කොළඹ": "Colombo",
  "නුවර එළිය": "Nuwara Eliya",
  "බදුල්ල": "Badulla",
  "මාතලේ": "Matale",
  "ගම්පහ": "Gampaha",
  "කළුතර": "Kalutara",
  "මොනරාගල": "Monaragala",
  "ගාල්ල": "Galle",
  "මාතර": "Matara",
  "හම්බන්තොට": "Hambantota",
  "කුරුණෑගල": "Kurunegala",
  "පුත්තලම": "Puttalam",
  "අනුරාධපුර": "Anuradhapura",
  "පොළොන්නරුව": "Polonnaruwa",
  "ත්‍රිකුණාමලය": "Trincomalee",
  "බත්තිකලෝය": "Batticaloa",
  "අම්පාර": "Ampara",
  "යාපනය": "Jaffna",
  "කිලිනොච්චි": "Kilinochchi",
  "මන්නාරම": "Mannar",
  "මුල්ලතිව්": "Mullaitivu",
  "රත්නපුර": "Ratnapura",
  "කැගල්ල": "Kegalle"
};

router.get("/:district", async (req, res) => {
  try {
    let district = req.params.district.trim();
    district = districtMap[district] || district;

    
    const currentRes = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: `${district},LK`,
          units: "metric",
          appid: API_KEY
        }
      }
    );

    const currentData = currentRes.data;
    const conditionRaw = currentData.weather[0].main;
    const condition = conditionRaw === "Clear" ? "Sunny" : conditionRaw;
    const temperature = currentData.main.temp;

    
    const forecastRes = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: `${district},LK`,
          units: "metric",
          appid: API_KEY
        }
      }
    );

    let rainfall24h = 0;

    
    forecastRes.data.list.slice(0, 8).forEach(item => {
      if (item.rain && item.rain["3h"]) {
        rainfall24h += item.rain["3h"];
      }
    });

    rainfall24h = Number(rainfall24h.toFixed(1));

    
    const flood = disasterData.flood?.[district] || null;
    const landslide = disasterData.landslide?.[district] || null;

    let riskLevel = "LOW";

    if (flood && rainfall24h >= flood.rainfall24h) {
      riskLevel = flood.risk;
    }

    if (landslide && rainfall24h >= landslide.rainfall24h) {
      riskLevel = "VERY HIGH";
    }

    
    res.json({
      district,
      weather: {
        condition,
        temperature,
        rainfall24h,
        riskLevel
      },
      disaster: {
        flood,
        landslide
      },
      emergencyContacts: disasterData.emergencyContacts
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Weather fetch failed" });
  }
});

module.exports = router;
