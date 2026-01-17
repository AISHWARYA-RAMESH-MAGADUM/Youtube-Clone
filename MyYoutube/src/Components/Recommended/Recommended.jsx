import React, { useEffect, useState } from "react";
import './Recommended.css';
import { API_KEY } from "../../Data";
import { Link } from "react-router-dom";

const Recommended = ({ categoryId = 0 }) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&maxResults=20&videoCategoryId=${categoryId}&regionCode=IN&key=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      console.log("API DATA:", data);

      setApiData(data.items || []);
    } catch (err) {
      console.error(err);
      setApiData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [categoryId]);

  return (
    <div className="recommended">
      {loading ? (
        <p>Loading videos...</p>
      ) : apiData.length > 0 ? (
        apiData.map((item) => (
          <Link
            to={`/video/${item.id}`}
            key={item.id}
            className="side-video-list"
          >
            <img
              src={item.snippet.thumbnails.medium.url}
              alt={item.snippet.title}
            />
            <div className="vid-info">
              <h4>{item.snippet.title}</h4>
              <p>{item.snippet.channelTitle}</p>
            </div>
          </Link>
        ))
      ) : (
        <p>No videos found</p>
      )}
    </div>
  );
};

export default Recommended;