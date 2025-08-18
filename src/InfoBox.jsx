import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormRoundedIcon from '@mui/icons-material/ThunderstormRounded';
 import "./InfoBox.css";

export default function InfoBox({ info }) {

    const HOT_URL = "https://plus.unsplash.com/premium_photo-1750254738802-3116a49c84ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c3ByaW5nJTIwY2xpbWF0ZXxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1603726574752-a85dc808deab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    return (
        <div className="InfoBox">
            <h1>Weather Information</h1>
            <div className='cardcontainer'>
                <Card sx={{ display: 'flex' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', background:'black', color:'white' }}>
                        <CardContent sx={{ flex: '1 0 auto' }}>
                            <Typography component="div" variant="h5">
                               <h2> TODAY</h2>
                            </Typography>
                            <Typography
                                variant="subtitle1"
                                component="div"
                                sx={{ color: 'text.secondary', background:'black', color:'white',}}
                            ><h2>{info.humidity>90? (<ThunderstormRoundedIcon/>):info.temp> 25 ?(<SunnyIcon/>) : (<AcUnitIcon/>)} {" "} {info.City}</h2>
                                <div>Temperature - {info.temp}&deg;</div>
                                <div>Humidity - {info.humidity}</div>
                                <div>Temperature Max - {info.tempMax}&deg;</div>
                                <div>Temperature Min - {info.tempMin}&deg;</div>
                                <div>The weather can be described as {info.weather} feels Like <br/>{info.feelsLike}&deg;</div>
                            </Typography>
                        </CardContent>

                    </Box>
                    <CardMedia
                        component="img"
                        sx={{ width: 350, height: 390  }}
                        image={info.humidity > 90 ? RAIN_URL : info.temp > 25 ? HOT_URL : COLD_URL}
                    />
                </Card>
            </div>
        </div>
    )
}