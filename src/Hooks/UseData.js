import { useEffect, useState } from "react";

const UseData = () => {

// ==================================== Category ==================================================

    const[Category,setCategory] = useState([]);
    useEffect(()=>{
        fetch("/Category/Category.json").then(
            (res)=> res.json()
        ).then((data)=> setCategory(data));
    },[]);

// ================================ Product =========================================================

     const[Product,setProduct] = useState([]);
    useEffect(()=>{
        fetch("/Product/Product.json").then(
            (res)=> res.json()
        ).then((data)=> setProduct(data));
    },[]);
    
// ============================== Collection =========================================================

     const[Collection,setCollection] = useState([]);
    useEffect(()=>{
        fetch("/Collection/Collection.json").then(
            (res)=> res.json()
        ).then((data)=> setCollection(data));
    },[]);

    return{Category,Product,Collection}
};

export default UseData;