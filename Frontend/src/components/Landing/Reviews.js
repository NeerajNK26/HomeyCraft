import React, { useState, useEffect } from 'react';
import { Modal, Typography, Card, CardContent, Avatar } from '@mui/material';
import axios from 'axios';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
 
const Reviews = ({ open, onClose, prodId }) => {
  const [reviews, setReviews] = useState([]);
 
  const token = localStorage.getItem('userLogin')
  useEffect(() => {
    if (open) {
      axios.get(`http://localhost:10000/api/v1/review/gets/${prodId}`,{headers: { Authorization: `Bearer ${token}` }})
        .then(response => {
          setReviews(response.data);
        })
        .catch(error => {
          console.error('Error fetching reviews:', error);
        });
    }
  }, [open, prodId]);
 
  const convertToStars = (rating) => {
    const numStars = parseInt(rating);
    const filledStars = Array.from({ length: numStars }, (_, index) => index + 1);
    const emptyStars = Array.from({ length: 5 - numStars }, (_, index) => index + numStars + 1);
    return (
      <>
        {filledStars.map((star, index) => (
          <span key={index} style={{ color: '#FF5758' }}>&#9733;</span>
        ))}
        {emptyStars.map((star, index) => (
          <span key={index} style={{ color: '#FF5758' }}>&#9734;</span>
        ))}
      </>
    );
  };
 
  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ position: 'absolute', top: '46.5%', left: '49.5%', transform: 'translate(-50%, -50%)', backgroundColor: '#fff', padding: '20px', borderRadius: '20px', width: "850px", height: "550px" }}>
        <Typography variant="h5">Reviews</Typography>
        {reviews.length === 0 && <Typography style={{ textAlign: "center" }}>No reviews available</Typography>}
        {reviews.length > 0 && (
          reviews.map(review => (
            <Card key={review.id} style={{ marginBottom: '10px' ,borderRadius:"20px", padding:"0px"}}>
              <CardContent>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
                  <Avatar style={{width:"25px", height:"25px" ,background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)'}}>
                    <AccountCircleIcon style={{width:"15px"}}  />
                  </Avatar>
                  <Typography variant="body1" color="textPrimary" style={{ marginLeft: '10px' ,fontWeight:"bold"}}>{review.customerEmail}</Typography>
                </div>
                <Typography variant="body2" color="textSecondary">{review.reviews}</Typography>
                <Typography variant="body2" color="textSecondary" style={{fontSize:"20px"}}>{convertToStars(review.rating)}</Typography>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </Modal>
  );
};
 
export default Reviews;