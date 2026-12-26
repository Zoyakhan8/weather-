import https from "https";
import readline from "readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
const getWeather = () => {
    rl.question("enter city name : ", (city) => {
        const url = `https://api.weatherstack.com/forecast?access_key=3d971752c5544b26f57c32ea78dee93f&query=${city}`
        https.get(url, (res) => {
            let data = "";
            res.on('data', (chunk) => {
                data += chunk
            })
            res.on('end', () => {
                const weather = JSON.parse(data).current
                const airQuality=JSON.parse(data).current.air_quality
                const airDetails=()=>{
                    Object.entries(airQuality).map(([key,value])=>{
                        console.log(`${key} : ${value}`)
                    })
                }
                console.log(weather)
                console.log(` Temperature : ${weather.temperature}`)
                console.log(` Humidity : ${weather.humidity}`)
                console.log(` Weather Description : ${weather.weather_descriptions}`)
                console.log(` Air Quality : `)
                airDetails();
            })
        })
    })
}
getWeather()