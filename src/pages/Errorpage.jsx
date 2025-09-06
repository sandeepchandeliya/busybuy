import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ErrorPage(){
    const navigate = useNavigate();

    useEffect(()=>{
        setTimeout(() => {
            navigate('/')
        }, 3000);
    },[])

    return(
        <>
          <div>
            <h1>Oops Something Went Wrong!</h1>
            <h2>Redirecting to the last visited page</h2>
          </div>  
        </>
    )
}