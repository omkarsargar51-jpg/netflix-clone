// Player.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState(null);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2N2I0YTVkNmQzYjc5NTlhYzdjMTQ5YTVkMGM5M2FkNyIsIm5iZiI6MTc1MzcxMjA0My44NjA5OTk4LCJzdWIiOiI2ODg3ODVhYjFiYzBmZDFiNTdkOWI4ZDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.0C2ZIC_wqJE3Qp_dzLwq_87_k64ructYgq-R8uMcvsE'
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.results && res.results.length > 0) {
          // --- THIS IS THE CORRECTED LOGIC ---
          let trailer = res.results.find(video => video.type === 'Trailer');
          if (trailer) {
            setApiData(trailer);
          } else {
            // Fallback: If no official trailer is found, take the first video available
            setApiData(res.results[0]);
          }
        } else {
          setApiData(null);
        }
      })
      .catch((err) => {
        console.error(err);
        setApiData(null);
      });
  }, [id]);

  return (
    <div className='player'>
      <img
        src={back_arrow_icon}
        alt="Back"
        onClick={() => {
          navigate(-1);
        }}
      />
      {apiData ? (
        <iframe
          width='90%'
          height='90%'
          src={`https://www.youtube.com/embed/${apiData.key}?autoplay=1&rel=0`}
          title='trailer'
          frameBorder='0'
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          allowFullScreen
        ></iframe>
      ) : (
        <p className="no-video-message">Video not available</p>
      )}
      <div className="player-info">
        {apiData && (
          <>
            <p>{apiData.published_at.slice(0, 10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Player;