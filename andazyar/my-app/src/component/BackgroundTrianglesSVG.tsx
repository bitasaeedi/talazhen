import React from 'react'
import backgroundImage from "../assest/bg.jpg";
import styles from './BackgroundTrianglesSVG.module.css';

const BackgroundTrianglesSVG = () => {
  const height = 290;
  
  return (
    <div style={{ 
      height: `${height}px`, 
      position: "relative", 
      width: "100%", 
      overflow: "hidden" 
    }}>
      {/* Background image with blur */}
      <img 
        style={{ 
          width: "100%", 
          height: "100%", 
          objectFit: "cover",
        //   filter: "blur(2px) saturate(0.85)",
          opacity: 0.6
        }} 
        src={backgroundImage} 
        alt="background" 
      />
      
      {/* Blue triangles overlay */}
      <svg
        className={styles.svg}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1
        }}
        viewBox={`0 0 100 200`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Large blue triangle - top right */}
        <polygon
          className={styles.triangle}
          points={`70,90 200,200 300,0 100,${height * 0.2}`}
          fill="#7fb0ff"
          opacity="0.75"
        />
        {/* Additional blue triangle - top left */}
        <polygon
          className={styles.triangle}
          points={`0,0 180,-100 0,${height * 0.5}`}
          fill="#8eb8ff"
          opacity="0.7"
        />
        {/* Dark gray triangle - bottom covering area */}
        <polygon
          className={styles.triangle}
          points={`0,${height * 0.4} 375,200 0,${height} 0,${height}`}
          fill="#475569"
          opacity="0.8"
        />
        {/* Dark gray triangle overlay - right side */}
        <polygon
          className={styles.triangle}
          points={`70,100 200,210 300,10 100,${height * 0.2 + 10}`}
          fill="#475569"
          opacity="0.75"
        />
      </svg>
    </div>
  );
};

export default BackgroundTrianglesSVG;