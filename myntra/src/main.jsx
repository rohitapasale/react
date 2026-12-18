
import { createRoot } from 'react-dom/client'






function Card({offer="50%off",cloth="shirt"})
{
  return(
  <div style={{borderColor:'black',borderWidth:"4px",borderStyle:"solid",padding:"6px"}}>
    <img style = {{height:"250px",width:"220px"}} src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQTOR5dHtR59aMQRi9raaSPsD8_-12BKeZsBP0yxKBArAmLKNLGseQ_SmRq8MF945Q4_CY-eget20AUkpl2CkGEGbjMUJYvsKwNuWvcUmU" alt="image"  />
    <h2>{offer}</h2>
    <h2>{cloth}</h2>

  
  </div>
  )
}


function App()
{
  // header
  //body
  // footer

  return(
  <div style={{display:"flex",flexWrap:"wrap",gap:"3px"}} >
    <Card offer="30-50%"cloth="shirt"/>
     <Card offer="4-50%"cloth="t-shirt"/>
      <Card offer="10-20%"cloth="pant"/>
    <Card offer="40-80%"cloth="jeans"/>
    <Card offer="30-50%"cloth="kurta "/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
    <Card/>
  </div>
  )
}




const root = createRoot(document.getElementById("root"));
root.render(<App/>)
