import React from 'react';
import axios from 'axios'; 
import { Card, Button, Form } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as solidStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as regularStar } from '@fortawesome/free-regular-svg-icons';
import './ReviewForm.css'; 
import Navbar from '../auth-profile/navbar';

import { useNavigate } from 'react-router-dom';


const URL = "http://localhost:10000/api/v1/review/add";


class ReviewForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      customerEmail: localStorage.getItem('userEmail'),
      productId: localStorage.getItem('productId'),
      reviews: '',
      rating: 0
    };
  }

  handleReviewChange = (event) => {
    this.setState({ reviews: event.target.value });
  };

  handleRatingChange = (newRating) => {
    this.setState({ rating: newRating });
  };
  
  handleSubmit = (event) => {
    event.preventDefault();
    const { customerEmail, productId, reviews, rating } = this.state;
  
    
    const name = event.target.elements.formName.value;
  
    const reviewData = {
      customerEmail,
      productId,
      reviews,
      rating,
      name 
    };
  
    axios.post(URL, reviewData, {
      headers: { Authorization: `Bearer ${localStorage.getItem('userLogin')}` }
    })
    .then((response) => {
      alert("Review posted successfully");
      this.props.history.push('/');
    })
    .catch((error) => {
      alert("An error occurred while posting the review");
    });
  };
  render() {
    const { customerEmail, productId, reviews, rating } = this.state;
    return (
      <section style={{ backgroundColor: '#eee' }}>
        <Navbar/>
        <br />
        <br />
        <Card className="review-card" style={{ width: '50%' }}>
          <Card.Body >
            <h2 className="review-title">Leave a Review</h2>
            <Form onSubmit={this.handleSubmit} style={{ width: 'auto' , paddingRight:'20px'}}>
              <Form.Group controlId="formName">
                <Form.Label className="form-label">Name</Form.Label>
                <div>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  className="form-input"
                />
                </div>
              </Form.Group>
              <Form.Group controlId="formReview">
                <Form.Label className="form-label">Review</Form.Label>
                <div>
                <Form.Control
                  as="textarea"
                  rows={5} // Increase the number of rows for a larger text box
                  placeholder="Enter your review"
                  value={reviews}
                  onChange={this.handleReviewChange}
                  className="form-input"
                />
                </div>
              </Form.Group>
              <Form.Group controlId="formRating">
                <Form.Label className="form-label">Product Rating</Form.Label>
                <div className="rating-stars">
                  {[...Array(5)].map((_, index) => (
                    <FontAwesomeIcon
                      key={index}
                      icon={index < rating ? solidStar : regularStar}
                      className="star-icon"
                      onClick={() => this.handleRatingChange(index + 1)}
                    />
                  ))}
                </div>
              </Form.Group>
              <Button variant="primary" type="submit" className="submit-btn" style={{
                color: '#fff',
                background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                borderRadius: '20px',
                marginRight: '10px',
                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
              }}>
                Submit
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </section>
    );
  }
}

export default ReviewForm;