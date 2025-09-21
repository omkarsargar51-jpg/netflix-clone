// TitleCards.jsx

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './TitleCards.css';

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      // ADD your TMDB API Key here as well
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2N2I0YTVkNmQzYjc5NTlhYzdjMTQ5YTVkMGM5M2FkNyIsIm5iZiI6MTc1MzcxMjA0My44NjA5OTk4LCJzdWIiOiI2ODg3ODVhYjFiYzBmZDFiNTdkOWI4ZDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.0C2ZIC_wqJE3Qp_dzLwq_87_k64ructYgq-R8uMcvsE'
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : 'now_playing'}`, // Use the category prop or default to 'now_playing'
      options
    )
      .then((res) => res.json())
      .then((res) => {
        setApiData(res.results);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [category]); // Add category to the dependency array

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className='card-list'>
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt={card.title} />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;