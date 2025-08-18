import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import{useState} from "react";
// import fromJSON from 'postcss/lib/fromJSON';

export default function SearchBox({updateInfo}) {
       let [city, setCity] = useState("");
       let [error, setError] = useState(false);
     const API_URL="https://api.openweathermap.org/data/2.5/weather"
     const API_KEY = "2458e1645613aea4fa0fba7b2229df24";

     let getWeatherInfo = async() => {
      try{
         let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
     let jsonResponse = await response.json();
  // console.log(jsonResponse);
  let result = {
    City: city,
    temp:jsonResponse.main.temp,
    tempMin: jsonResponse.main.temp_min,
       tempMax: jsonResponse.main.temp_max,
       humidity: jsonResponse.main.humidity,
       feelsLike:jsonResponse.main.feels_like,
       weather: jsonResponse.weather[0].description,
  };
  console.log(result);
  return result;
      }catch(err){
        throw err;
      };
     
 };


let handleChange = (evt) => {
    setCity(evt.target.value);
};
  
let handleSubmit = async(evt) => {
  try{
     evt.preventDefault();
    console.log(city);
    setCity("");
  let newInfo = await getWeatherInfo();
  updateInfo(newInfo);
  }catch(err){
    setError(true)
  }
};

    return (
    <div className="searchBox" >
        <form onSubmit={handleSubmit}>
         <TextField
          id="city" 
         label="City Name" 
         variant="outlined"
        
         required 
         value={city}
         onChange={handleChange}sx={{
      // White input text
      input: { color: "white" },

      // Label text color (City Name)
      "& .MuiInputLabel-root": { color: "white" },

      // Label color when focused
      "& .MuiInputLabel-root.Mui-focused": { color: "white" },

      // Border color
      "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "white" },
        "&:hover fieldset": { borderColor: "white" },
        "&.Mui-focused fieldset": { borderColor: "white" }
      }
    }}
  />
         <br/> <br/> 
           <Button variant="contained" type="submit" sx={{
          backgroundColor: "white",
          color: "black",
          "&:hover": {
            backgroundColor: "#ffffffff" // darker black on hover
          }
        }}> View Full Forecast </Button>
           {error && <p style={{color:"red"}}>Sorry, No Data Found</p>}
        </form>
        </div>
        );
} 