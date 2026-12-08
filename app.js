const express = require('express');
const app = express();
const port = 5000;

const path = require('path');
app.use('/static', express.static(path.join(__dirname, 'public')));


app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

app.get('/api/search', async (req, res)=>{
    const city = req.query.city;
    //console.log(city);
    const apiKey = '65eaec34e1503a18c146c8ec7c72ac80'

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metrics`);
        const data = await response.json();
        //console.log(data)
        res.json({
            iconCode: data.weather[0].icon,
            weather: data.weather[0].main,
            des: data.weather[0].description,
            icon: data.weather[0].icon,
            temperature: data.main.temp,
            name: data.name,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            sunrise: data.sys.sunrise,
            sunset: data.sys.sunset,
            real_feel: data.main.feels_like,
            longitude: data.coord.lon,
            latitude: data.coord.lat,
            wind_speed: data.wind.speed
        })
    } catch (error) { 
        res.status(500).json({message:'server error'});
        console.error(error.message);
        
    }

})



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
});