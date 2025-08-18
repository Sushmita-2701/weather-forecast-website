 import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState} from "react";

 export default function WeatherApp(){
    const [WeatherInfo, setWeatherInfo] = useState({
    
    city:"Delhi",
    feelsLike:24.34,
    temp:34,
    tempMin:34.55,
    tempMax:3.55,
    humidity:34.55,
    weather:"haze"
   });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return(
        <div style={{textAlign:"center"}}>
        <h1>Daily Weather Insights</h1>
        <SearchBox updateInfo ={updateInfo}/>
        <InfoBox info={WeatherInfo}/>

        </div>
    );
    
}