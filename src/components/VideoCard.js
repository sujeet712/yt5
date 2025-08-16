import React from 'react';

const VideoCard = ({ info }) => {
  // If info is undefined or null, return nothing or a loading placeholder
 
  if (!info) {
    return null; // or return <div>Loading...</div>;
  }

  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="video-card p-4 m-3" style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', maxWidth: '300px' }}>
      <img alt="thumbnail" src={thumbnails?.high?.url} style={{ width: '100%', borderRadius: '8px' }} />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><strong>{title}</strong></li>
        <li>{channelTitle}</li>
        <li>{Number(statistics?.viewCount).toLocaleString()} views</li>
      </ul>
    </div>
  );
};

export const AdVideoCard = ({info}) => {
  return (
    <div className="p-1 m-1  border border-red-900">
      <VideoCard info={info}/>
      <h1 className="p-1 m-1 border border-red-800">Add</h1>
    </div>
  )
}

export default VideoCard;


// import React from 'react';
// import PropTypes from 'prop-types';

// const VideoCard = ({ info }) => {
//   const { snippet, statistics } = info;
//   const { channelTitle, title, thumbnails } = snippet;

//   return (
//     <div className="video-card" style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', maxWidth: '300px' }}>
//       <img alt="thumbnail" src={thumbnails?.high?.url} style={{ width: '100%', borderRadius: '8px' }} />
//       <ul style={{ listStyle: 'none', padding: 0 }}>
//         <li><strong>{title}</strong></li>
//         <li>{channelTitle}</li>
//         <li>{Number(statistics?.viewCount).toLocaleString()} views</li>
//       </ul>
//     </div>
//   );
// };

// VideoCard.propTypes = {
//   info: PropTypes.shape({
//     snippet: PropTypes.shape({
//       title: PropTypes.string,
//       channelTitle: PropTypes.string,
//       thumbnails: PropTypes.object,
//     }),
//     statistics: PropTypes.shape({
//       viewCount: PropTypes.string,
//     }),
//   }),
// };

// export default VideoCard;


// import React from 'react'

// const VideoCard = ({info}) => {
//     console.log(info);
//     const { snippet , statistics} = info;
//     const { channelTitle, title, thumbnails } = snippet;

   
//   return (
//     <div>
//        <img alt="thumnails" src = {thumbnails.high.url} /> 
//        <ul>
//         <li>{title}</li>
//         <li>{channelTitle}</li>
//         <li>{statistics.viewCount}</li>
//        </ul>

//     </div>
//   );
// };

// export default VideoCard;

 // const {snippet, statistics } = info;
    // const { channelTitle,title, thumbnails } = snippet;

        // {/* <img alt= "thumbnail" src= {thumbnails.high.url}/>
        // <ul>
        //     <li>{title}</li>
        //     <li>{channelTitle}</li>
        //     <li>{statistics.viewcount}</li>
        // </ul> */}
