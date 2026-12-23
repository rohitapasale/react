

import { useState,useEffect } from "react";
 export default function Allprofiles()
{
     const [profiles,setprofiles] = useState([]);
      const getproflies = async()=>
         {
             //  const count = Number(number);
             const respose = await fetch(`https://api.github.com/users?per_page=${30}`);
             const result = await respose.json();
             setprofiles(result);
     
         } ;

          useEffect(()=>
             {
                 getproflies();
         
             },[]);


             return (
    <div>

        
        <div className="profiles">
            {
                profiles.map((profile) => {
                    return (
                        <div key={profile.id} className="cards">
                            <img src={profile.avatar_url}  />
                            <h3>{profile.login}</h3>
                            
                        </div>
                    );
                })
            }
        </div>

        </div>
    );
         
}