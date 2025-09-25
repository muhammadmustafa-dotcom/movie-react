import React, { useState } from "react";
import { Movies } from "./data";

const MoviesList = () => {
  const [moviesList, setMoviesList] = useState(Movies);

  const filterBycategory =(cat) =>{
    setMoviesList(Movies.filter((data) =>data.category ==cat))
 
  }

  return (
    <>
    <div className="my-3" style={{width:"1000px", margin:"auto"}}>
      <div className=" mx-auto text-center">
        <button onClick={()=>setMoviesList(Movies)} type="button" className="btn btn-outline-primary mx-2">
          All
        </button>
         <button onClick={()=>filterBycategory("Action")} type="button" className="btn btn-outline-secondary mx-2">
          Action
       
        </button>
        <button onClick={()=>filterBycategory("Thriller")} type="button" className="btn btn-outline-success mx-2">
          Thriller
        </button>
        <button onClick={()=>filterBycategory("Animation")} type="button" className="btn btn-outline-danger mx-2">
          Animation
        </button>
        <button onClick={()=>filterBycategory("Horror")} type="button" className="btn btn-outline-warning mx-2">
          Horror
        </button>
        <button onClick={()=>filterBycategory("Drama")} type="button" className="btn btn-outline-info mx-2">
          Drama
        </button>
        <button onClick={()=>filterBycategory("Sci-Fi")} type="button" className="btn btn-outline-light mx-2">
          Sci-Fi
        </button>
        
      </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem",
          textAlign: "center",
          width: "1200px",
          margin: "auto",
        }}
      >
        {moviesList.map((data) => (
          <div key={data.id} style={{ maxWidth: "250px" }}>
            <div style={{ padding: "10px" }} className="hover">
              <img
                style={{
                  width: "200px",
                  border: "3px solid pink",
                  borderRadius: "10px",
                }}
                src={data.poster_path}
                alt={data.title}
              />
            </div>
            <h5>{data.title}</h5>
            <p>{data.release_date}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default MoviesList;
