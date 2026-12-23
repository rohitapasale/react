
import { useEffect, useState } from "react";
import { useParams } from "react-router";

function Temp()
{
    return(
        <h1>done ji </h1>
    )
}

export default function User()
{


    const {name} = useParams();
    const [profile,setprofile] = useState(null);
    async function getproflie() {

        const respose = await fetch(`https://api.github.com/users/${name}`);
        const res = await respose.json();
        setprofile(res);
        
    }

    useEffect(()=>
    {
        getproflie();

    },[])
    if (!profile) {
        return <h2>Loading...</h2>;
    }


    
        return (
                        <div key={profile.id} className="cards">
                            <img src={profile.avatar_url}  />
                            <h3>{profile.login}</h3>
                            
                        </div>
                    );
    



}