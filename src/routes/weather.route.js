const express = require('express');
const axios = require('axios');

const router = express.Router();
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;


router.get('/current-weather', async (req, res) => {

    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/current.json`, {
            params: {
                key: WEATHER_API_KEY,
                q: req.query.q
            },
        });
        console.log(response.data);
        const weatherData = response.data;

        res.status(200).json({
            city: weatherData.location.name,
            temperature: weatherData.current.temp_c,
            description: weatherData.current.condition.text,
            humidity: weatherData.current.humidity,
            windSpeed: weatherData.current.wind_kph,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching weather data', error: error.message });
    }
});

router.get('/forecast', async (req, res) => {
    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/forecast.json`, {
            params: {
                key: WEATHER_API_KEY,
                q: req.query.q,
                days: req.query.days || 3,
            },
        });
        const forecastData = response.data;

        res.status(200).json(forecastData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching forecast data', error: error.message });
    }
});


router.get('/search', async (req, res) => {
    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/search.json`, {
            params: {
                key: WEATHER_API_KEY,   
                q: req.query.q,
            },
        });
        const searchData = response.data;

        res.status(200).json(searchData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching search data', error: error.message });
    }
});

router.get('/history', async (req, res) => {
    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/history.json`, {
            params: {
                key: WEATHER_API_KEY,
                q: req.query.q,
                dt: req.query.dt, // date in YYYY-MM-DD format
            },
        });
        const historyData = response.data;

        res.status(200).json(historyData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching history data', error: error.message });
    }
});

router.get('/alerts', async (req, res) => {
    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/alerts.json`, {
            params: {
                key: WEATHER_API_KEY,
                q: req.query.q,
            },
        });
        const alertsData = response.data;

        res.status(200).json(alertsData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching alerts data', error: error.message });
    }
}); 

router.get('/timezone', async (req, res) => {
    try {
        const response = await axios.get(`${process.env.WEATHER_BASE_URL}/timezone.json`, {
            params: {
                key: WEATHER_API_KEY,
                q: req.query.q,
            },
        });
        const timezoneData = response.data;

        res.status(200).json(timezoneData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching timezone data', error: error.message });
    }
}); 

module.exports = router;