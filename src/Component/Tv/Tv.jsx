import axios from "axios";
import style from "../Tv/Tv.module.css";
import { useEffect, useState } from "react";
import {Link} from 'react-router-dom';


export default function Tv() {

  const[tv,setTv] = useState([]);

  async function tvTrends(){
    let {data} = await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`);
    console.log(data.results);
    setTv(data.results);
  }

  useEffect(() => {
    tvTrends()
  }, []);

  // useEffect(() => {
  //   document.getElementById("readBtn").addEventListener("click",overFlowText)
  // }, []);

  //  function overFlowText(){
  //     let element = document.getElementById("cardBody");
  //     element.innerText="Read less";
  //     element.classList.remove("cardHidden");
  //     element.classList.add("cardVisible");
  // }
  
  
  return <>
    <h1 className={style.test}>Tv page</h1>
    <div className="container">
      <div className="row">
        {tv.map((y)=>
        <div className="col-md-3" key={y.id}>
          <div className="card mb-5">
            <img src={'https://image.tmdb.org/t/p/w500/'+y.poster_path} className="card-img-top" alt="..." />
            <div id="cardBody" className={`${style.cardStyle} ${style.cardHidden} card-body`}>
              <h5 className="card-title">{y.name}</h5>
              <p className="card-text">{y.overview}</p>
              
            </div>
            <Link id="readBtn" className="btn btn-primary">read more</Link>
          </div>

        </div>
        )}
        
      </div>
    </div>

    
  </>
}
