import { useEffect, useState } from 'react';
import axios from 'axios';
// import {Link} from 'react-router-dom';
import ReactReadMoreReadLess from "react-read-more-read-less";
import style from '../Movies/Movies.module.css';


export default function Movies() {

  // restore data from array
  const[movie,setMovie] = useState([])

  //fatch data from api
  async function MoviesTrend(){
  let {data} = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`);
  console.log(data.results);
  //b3rad beha al movies w a update btha
  setMovie(data.results)
}
// call myfunction , empty array => e3ny htzhar awal 7aga law fe 7aga fel array henfzha al awal
useEffect(() => {
 MoviesTrend();
}, []);


  return <>
  <h1 className={`${style.test} mt-3`}>movies page</h1>
  <div className='container'>
    <div className="row">
      {movie.map((x)=>
        <div className="col-md-3" key={x.id}>
          <div className="card mb-5">
            <img src={'https://image.tmdb.org/t/p/w500/' + x.poster_path} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">{x.title}</h5>
              <ReactReadMoreReadLess
                readMoreClassName={style.readMoreClassName}
                readLessClassName={style.readLessClassName}
                readMoreStyle={{whiteSpace: "nowrap", textDecoration: "none"}}
                charLimit={100}
                readMoreText={"Read more ▼"}
                readLessText={"Read less ▲"}
            >
                {x.overview}
            </ReactReadMoreReadLess>
              {/* <p className={`${style.more} card-text`}>{x.overview}</p> */}
            </div>
          </div>
      </div>
      )}

      
    </div>
  </div>
  </>
}
