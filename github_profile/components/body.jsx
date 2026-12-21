import { useCallback, useEffect, useState } from "react";

function Body()
{

    const [profiles,setprofiles] = useState([]);
    const [number,setnumber] = useState("10");


    // async function getproflies()
    // {

    //     const count = Number(number);
    //     const respose = await fetch(`https://api.github.com/users?per_page=${count}`);
    //     const result = await respose.json();
    //     setprofiles(result);

    // }


    const getproflies = useCallback(async()=>
    {
          const count = Number(number);
        const respose = await fetch(`https://api.github.com/users?per_page=${count}`);
        const result = await respose.json();
        setprofiles(result);

    },[number])
    

    useEffect(()=>
    {
        getproflies();

    },[number]);


   return (
    <div>

        <input type="range"  value={number} onChange={(e)=>
            {
                setnumber(e.target.value)
            }
        }
          />
          <h2>{number}</h2>


        <div className="profiles">
            {
                profiles.map((profile) => {
                    return (
                        <div key={profile.id} className="cards">
                            <img src={profile.avatar_url}  />
                            <h3>{profile.login}</h3>
                            <a href={profile.html_url} target="_blank">
                                View Profile
                            </a>
                        </div>
                    );
                })
            }
        </div>

        </div>
    );
}




export default Body;