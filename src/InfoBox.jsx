import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({info}) {
  const INIT_URL =
    "https://plus.unsplash.com/premium_photo-1667662786108-8fe72198def2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHVza3klMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500";

  const HOT_URL="https://media.istockphoto.com/id/824845572/photo/thermometer-sun-high-degres-hot-summer-day-high-summer-temperatures.webp?a=1&b=1&s=612x612&w=0&k=20&c=DPDwtq156djUSKSd57TR23BmU4vzC8xqolwMkqHCdfU=";
  const COLD_URL="https://images.unsplash.com/photo-1519944159858-806d435dc86b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500";
  const RAIN_URL="https://images.unsplash.com/photo-1475116127127-e3ce09ee84e1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbiUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500";

  return (
    <div className='InfoBox'>
      
      <div className="cardContainer">
      <Card sx={{ maxWidth: 345, margin: "auto" }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="140"
            image={info.humidity>80 ? RAIN_URL : info.temp>15 ? HOT_URL: COLD_URL}
            alt="Weather"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}{info.humidity>80 ? <ThunderstormIcon/> : info.temp>15 ? <SunnyIcon/>: <AcUnitIcon/>}
            </Typography>

            {/* ✅ Fixed syntax issue here (moved closing bracket) */}
            <Typography variant="body2" sx={{ color: "text.secondary" }} component="span">
              <p>Temperature: {info.temp}&deg;C</p>
              <p>Humidity: {info.humidity}%</p>
              <p>Min Temp: {info.tempMin}&deg;C</p>
              {/* ✅ Fixed typo — tempmax → tempMax */}
              <p>Max Temp: {info.tempMax}&deg;C</p>
              <p>The weather can be described as <i>{info.weather} </i>and feels like  {info.feelsLike}&deg;C</p>
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      </div>
    </div>
  );
}
