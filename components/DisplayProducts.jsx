import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import Data from './Data'
function DisplayProducts({cart,setCart}) {
    const [searchparams]=useSearchParams();
    const val=searchparams.get('search');
    
    const {categoryname}=useParams();
    let data=[];
    if (categoryname === "cake") {
        data = Data.filter((item) => item.category === "Cakes");
    }
    else if (categoryname === "cookie") {
        data = Data.filter((item) => item.category === "Cookies");
    }
    else if (categoryname === "Bread") {
        data = Data.filter((item) => item.category === "Breads");
    }
    else if (categoryname === "pastrie") {
        data = Data.filter((item) => item.category === "Pastries");
    }else{
        data=Data;
    }
    if(val){
        data=data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
    }
    function cartitems(i){
        // based on id filter
        let obj=data.find((n)=>n.id===(Number)(i));
        // cart some check id
        let exist=cart.some((o)=>o.id==obj.id);
        if(exist){
            alert('product already added');
        }else{
            alert('product added succesfully');
            setCart([...cart, { ...obj, quantity: 1 }]);
        }
    }
    if(data.length==0){
       return (<h1 style={{textAlign:'center'}}>Product not found😥</h1>)
    }
  return (
     <div>
            

            <div className="product-container">
                {data.map((item) => (
                    <div className="product-card" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <h4>₹{item.price}</h4>
                        
<button onClick={() => cartitems(item.id)}>
    Add to Cart 
</button>

                        
                    </div>
                ))}
            </div>
        </div>
  )
}

export default DisplayProducts