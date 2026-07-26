
import { useEffect, useState } from 'react';
import Card from './Card'
function Body()
{
const [list,setlist]= useState([]);
const [filterlist,setfilterlist] = useState([]);
const [name,setname] = useState("");
console.log(name);
useEffect(()=>
{
    async function call()
    {
        const data = await fetch("https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.619921088970543&lng=73.74858181024261&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const res = await data.json();
        const  reslist =
   res?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

   setlist(reslist);
  setfilterlist(reslist);

    }
    call();

},[])
function solve()
{
    const temp =  list.filter((item)=>
    {
        return item.info.
avgRating>4;

    })
    setfilterlist(temp);
}
if(list.length==0)
{
    return(
        <>
        <h1>loading</h1>
        </>
    )
}
function helper()
{
    const str = name ;
    const temp = list.filter((item)=>
    {
        return item.info.name.toLowerCase().includes(str.toLowerCase());
    })
   setfilterlist(temp);

}
function update(e)
{
setname(e.target.value);
}
    return(
        <>
        <div>
        <h3 className='search' onClick={solve}>top restaurants</h3>
        <input type="text"  value = {name} className='input' onChange={update}/>
        <button type='submit' onClick={helper}> sumbit </button>
        </div>
    <div className="body">
        {
            filterlist.map((item)=>
            {
                return <Card       key={item.info.id}
      data={item.info}
/>
            })
        }
    </div>
       
        
        
        
        </>
    )


}
export default Body ;
