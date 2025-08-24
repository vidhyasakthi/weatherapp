import { useState } from "react"
import axios from "axios"
function Middle()
{
     const [city,setcity]=useState("")
     const[weather,setweather]=useState("")
     const [temp,settemp]=useState("")
     const [desc,setdesc]=useState("")
  function handleCity(evt){
    setcity(evt.target.value)
  }
  function getWeather(){
    var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=ddae345190a28bbc3afdf58777279a66`)
    weatherData.then(function(success){
      console.log(success.data)
      setweather(success.data.weather[0].main)
      setdesc(success.data.weather[0].description)
      settemp(success.data.main.temp)
    })
  }
    return(
        <div className="mt-2">
            <div>
          <input onChange={handleCity} type='text' placeholder=' Enter your City Name' className="border-black rounded-md p-1" ></input>
          </div>
          <div className="mt-2">
          <button onClick={getWeather} className="bg-black text-white p-1 border-black rounded-md">Get Report</button>
          </div>
          {/* Footer */}
          <div className="mt-2 font-medium">
            <p>Weather: {weather}</p>
            <p>Temperature: {temp}°C</p>
            <p>Description: {desc}</p>
          </div>

          </div>
          
    )
}
export default Middle