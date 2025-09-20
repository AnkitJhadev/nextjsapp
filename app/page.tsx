
import axios from "axios";
export default async function Home() {
  const getData = await axios.get('http://localhost:3000/api/user')

  console.log(getData);


  return (
  <>   
 {
   <><h1> {getData.data.name}</h1><h1> {getData.data.email}</h1></>
}
  
  
  
  </>
  );
}
