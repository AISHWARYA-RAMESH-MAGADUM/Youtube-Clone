import React, { useEffect, useState } from 'react'
import './Feed.css'
import thumbnail1 from '../../assets/thumbnail1.png'

import { Link } from "react-router-dom";
import { API_KEY , value_convertor} from '../../Data';
import moment from 'moment';


const Feed = ({ category }) => {
  const [Data, setData] = useState([]);

 const fetchData = async () => {
    const videoList_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=20&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;

    const response = await fetch(videoList_url);
    const result = await response.json();
    setData(result.items || []);
  };
  
      useEffect(()=>{
        fetchData();
      },[category]);
  


  return (
    <div className="feed">
      {Data.map((item, index)=>{
        return(
           <Link to={`video/${item.snippet.categoryId}/${item.id}`} className="card" key={item.id}>
          <img src={item.snippet.thumbnails.medium.url} alt="" />
          <h2>{item.snippet.title}</h2>
          <h3>{item.snippet.channelTitle}</h3>
          <p>{value_convertor(item.statistics.viewCount)} views . {moment(item.snippet.publishedAt).fromNow()}</p>
        </Link>
        )
      })}     
    </div> 
  );
};

export default Feed