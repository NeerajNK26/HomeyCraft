import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Card, CardContent, CardMedia, Grid } from '@mui/material';
import Navbar from './Navbar';
import Footer from '../auth-profile/footer';
const MyOrders = () => {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem('userEmail')

  const sellerHandling = () => {
    window.location.href = '/sellerOrders';
  };
  const navigate = useNavigate();
  const review = (productid) => {
    localStorage.setItem('productId',productid)
    console.log(productid)
    navigate('/postReview');
  };
  const token= localStorage.getItem('userLogin')
  useEffect(() => {
    axios.get(`http://localhost:10000/orders/get/${userId}`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setOrders(response.data);
      })
      .catch(error => {
        console.error("Error fetching orders:", error);
      });
  }, [userId]);

  return (
    <section style={{ backgroundColor: '#eee' }}>
    <Navbar/>
    <Container maxWidth="lg"  >
      <Typography variant="h3" align="center" gutterBottom>
        My Orders
      </Typography>
      {orders.length === 0 ? (
     
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                height="60vh"
                flexDirection="column"
              >
                <Typography variant="h2" align="center" gutterBottom>
                  You have no orders yet.
                </Typography>
                <Button  variant="contained"
                        color="error"
                        size="small"
                        style={{
                          color: '#fff',
                          background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                          borderRadius: '20px',
                          marginRight: '10px',
                          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                        }} onClick={() => window.location.href = '/'}>
                  Start Shopping
                </Button>
              </Box>
      ) : (
        <Grid container spacing={4}>
          {orders.map(order => (
            <Grid item key={order.orderId} xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Order ID: {order.orderId}</Typography>
                  <Typography variant="subtitle1">Total Amount: ₹ {order.amount}</Typography>
                  <Typography variant="subtitle1">Order Status: {order.status}</Typography>
                </CardContent>
                <Box padding={2} style={{width:"2000px",background: 'linear-gradient(45deg, #ECD7D7 30%, #FAB5B5 30%)',
                                borderRadius: '0px',
                                marginRight: '10px',
                                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)'}}>
                  <Grid container spacing={2}>
                    {order.cartData.map(item => (
                      <Grid item key={item.productId} xs={12} sm={6} md={4}>
                        <Card style={{ display: 'flex' }}>
                          {item.imageData && (
                            <CardMedia
                              component="img"
                              style={{ width: 150 }}
                              image={`data:${item.contentType};base64,${item.imageData}`}
                              alt={item.productName}
                            />
                          )}
                          <CardContent style={{ flex: '1 0 auto' }}>
                            <Typography variant="body1">Product ID: {item.productId}</Typography>
                            <Typography variant="body1">Name: {item.productName}</Typography>
                            <Typography variant="body1">Product Status: {item.productstatus}</Typography>
                            {item.productstatus === 'Delivered' && (
                              <Button  variant="contained"
                              color="error"
                              size="small"
                              style={{
                                color: '#fff',
                                background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                borderRadius: '20px',
                                marginRight: '10px',
                                boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                              }} onClick={()=>review(item.productId)}>
                                Review
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
    <div>
      <br/>
      <br/>
    </div>
    <Footer/>
    </section>
  );
};

export default MyOrders;
