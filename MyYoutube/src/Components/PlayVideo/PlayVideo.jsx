import React, { useState, useEffect } from 'react'
import './PlayVideo.css'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import { API_KEY, value_convertor } from "../../Data";
import moment from 'moment';
import { useParams } from 'react-router-dom'

const PlayVideo = () => {

  const { videoId } = useParams();

  const [apiData, setApiData] = useState(null);
  const [ChannelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);

  const fetchVideoData = async () => {
    const videoDetails_url =
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;

    const response = await fetch(videoDetails_url);
    const data = await response.json();
    setApiData(data.items?.[0] || null);
  };

  const fetchOtherData = async () => {
    if (!apiData?.snippet?.channelId) return;

    const channelDetails_url =
      `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;

    const channelRes = await fetch(channelDetails_url);
    const channelData = await channelRes.json();
    setChannelData(channelData.items?.[0] || null);

    const comment_url =
      `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&maxResults=100&videoId=${videoId}&key=${API_KEY}`;

    const commentRes = await fetch(comment_url);
    const commentJson = await commentRes.json();
    setCommentData(commentJson.items || []);
  };

  useEffect(() => {
    fetchVideoData();
  }, [videoId]);

  useEffect(() => {
    if (apiData) {
      fetchOtherData();
    }
  }, [apiData]);

  return (
    <div className='play-video'>
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>

      <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>

      <div className="play-video-info">
        <p>
          {apiData ? value_convertor(apiData.statistics?.viewCount) : "16k"} views
          {apiData ? ` • ${moment(apiData.snippet.publishedAt).fromNow()}` : ""}
        </p>
        <div>
          <span><img src={like} alt="" />{apiData ? value_convertor(apiData.statistics?.likeCount) : "50k"}</span>
          <span><img src={dislike} alt="" />540</span>
          <span><img src={share} alt="" />Share</span>
          <span><img src={save} alt="" />Save</span>
        </div>
      </div>

      <hr />

      <div className="publisher">
        {ChannelData?.snippet?.thumbnails?.default?.url && (
          <img src={ChannelData.snippet.thumbnails.default.url} alt="" />
        )}
        <div>
          <p>{apiData ? apiData.snippet.channelTitle : "Channel Name"}</p>
          <span>{ChannelData ? value_convertor(ChannelData.statistics?.subscriberCount) : "1M"} Subscribers</span>
        </div>
        <button>Subscribe</button>
      </div>

      <div className="description">
        <p>{apiData ? apiData.snippet.description.slice(0, 250) : "Description Here"}</p>
        <hr />
        <h4>{apiData ? value_convertor(apiData.statistics?.commentCount) : "490"} Comments</h4>

        {commentData.map((item, index) => (
          <div key={index} className="comment">
            {item?.snippet?.topLevelComment?.snippet?.authorProfileImageUrl && (
              <img
                src={item.snippet.topLevelComment.snippet.authorProfileImageUrl}
                alt=""
              />
            )}
            <div>
              <h3>
                {item.snippet.topLevelComment.snippet.authorDisplayName}
                <span> {moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span>
              </h3>
              <p>{item.snippet.topLevelComment.snippet.textOriginal}</p>
              <div className="comment-action">
                <img src={like} alt="" />
                <span>{value_convertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                <img src={dislike} alt="" />
                <span>Reply</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayVideo;