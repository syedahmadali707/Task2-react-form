import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [city, setCity] = useState("");
  const [temp,setTemp]=useState(0);
  const[country,setCountry]=useState("")

 const handleChange=(e)=>{
  setCity(e.target.value);
 }
  const handleCountryChange=(e)=>{
  setCountry(e.target.value);
 }

 const handleSubmit= async(e)=>{
e.preventDefault();
try {
  const weather=await axios.get(
`https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}`
);
setTemp(weather.data.current.temp_c)
} catch (error) {
  console.log("Error feteching the weather data",error)
}
 };

  return (
    <>
    <h1>Form Handling through react</h1>
    <form className="form" onSubmit={handleSubmit}>
      <input type="text" placeholder="city" onChange={handleChange} >
      </input><br></br>
       <input type="text" placeholder="country" onChange={handleCountryChange} >
      </input><br></br>
<button type="submit">Submit</button>
    </form>
    
   <h1>{temp}</h1>
     
    </>
  )
}

export default App
