import React, { useState, useEffect } from 'react';
import CandandSoaps from '../assets/candles and soaps.jpg'
import Decoration from '../assets/Decoration.png'
import Pottery from '../assets/HANDMADE1.jpeg'
import soaps from '../assets/soaps.jpg'
import jewels from '../assets/jewels.jpg'
import bags from '../assets/jute bags.jpg'
import deco from '../assets/deco.jpg'
import { borderRadius } from '@mui/system';

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [Pottery, soaps, jewels, bags, deco]; 

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    }, 3000);
    
    return () => clearInterval(intervalId);
  }, [images.length]);

  const handleScrollDown = () => {
    window.scrollTo({
      top: 800,
      behavior: 'smooth',
    });
  };

  return (
    <>
    <div style={{ position: 'relative', width: '1200px', height: '560px', overflow: 'hidden' }}>
      {images.map((image, index) => (
        <img 
          key={index} 
          src={image} 
          alt={`Slide ${index}`} 
          style={{ 
            width: '800px', 
            height: '560px', 
            position: 'absolute', 
            top: '0', 
            left: '0', 
            opacity: index === currentIndex ? 1 : 0,
            transition: 'opacity 2s ease',
          }} 
        />
      ))}
    </div>
    <div style={{ position: 'absolute', top: '250px', right: '30px', width: '400px', height: '500px', color: 'black', textAlign: 'left', padding: '20px', fontSize: "23px" }}>
      <p>Shop Handmade, Shop HomeyCraft!</p>
      <button onClick={handleScrollDown} style={{
  background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
  color: "white",
  padding: "10px 20px",
  border:"none",
  fontSize: "20px",
  transition:" background-color 0.3s ease",
  fontWeight:"bold",
  cursor: "pointer"
}
}>SHOP NOW </button>
    </div>
    </>
  );
};

export default Slider;
