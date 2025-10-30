import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, ErrorMessage } from 'formik';
import Navbar from './Navbar';
import * as Yup from 'yup';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Button, TextField, CircularProgress, Box, Typography, Container, Modal, Backdrop, Fade } from '@mui/material';
import Footer from '../auth-profile/footer';

const BuyNow = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userEmail')
  const productId =localStorage.getItem('productId')
  const [totalPrice, setTotalPrice] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const [openModal, setOpenModal] = useState(false); 
  const [myProduct, setMyProduct] = useState([])
  const token = localStorage.getItem('userLogin')
  
  useEffect(()=>{
        console.log(productId)
        axios.get(`http://localhost:10000/api/product/${productId}`,{headers: { Authorization: `Bearer ${token}` }})
          .then(response => {
            setMyProduct(response.data);
            console.log(response)
            console.log(myProduct);
          })
          .catch(error => {
            console.error('Error fetching products:', error);
          });
  },[])

  const product = [
    {
      productId: productId,
      productName: myProduct.productName,
      price: myProduct.offerPrice || myProduct.price,
      quantity: 1,
     
      userId: userId,
      sellerId: myProduct.sellerId,
      
      imageData:myProduct.image ,
      customization:"No customization specified",
      productstatus:"processing"
    }
  ];


  useEffect(() => {
    if (product.length > 0) {
      setTotalPrice(product[0].price);
    }
  }, [product]);

  const initialValues = {
    buyerName: '',
    contact: '',
    address: ''
  };

  const validationSchema = Yup.object({
    buyerName: Yup.string().required('Required'),
    contact: Yup.string().matches(/^\d{10}$/, 'Contact number is not valid').required('Required'),
    address: Yup.string().required('Required')
  });

  const handleOrderCreation = async (method, values, resetForm) => {
    const orderDetails = {
      buyerName: values.buyerName,
      contact: values.contact,
      address: values.address
    };

    try {
      setIsLoading(true); 
      if (method === 'online') {
        const paymentResponse = await handleOnlinePayment(totalPrice, values.buyerName, userId, values.address, values.contact);
        if (paymentResponse.razorpay_payment_id) {
          createOrder(orderDetails);
        }
      } else if (method === 'cod') {
        createOrder(orderDetails);
      }

      resetForm();
    } catch (error) {
      console.error('Error processing order:', error);
    } finally {
      setIsLoading(false); 
    }
  };

  

  const createOrder = (orderDetails) => {
    axios.post('http://localhost:10000/orders/create/buynow', { orderDetails, productDetails: product },{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        console.log('Order created successfully', response.data);
        handlePaymentSuccess(response.data); 
      })
      .catch(error => {
        console.error('There was an error creating the order!', error);
      });
  };

  const handleOnlinePayment = (totalPrice, buyerName, userId, address, contact) => {
    return new Promise((resolve, reject) => {
      var options = {
        key: "rzp_test_SQuXc5eembdWTP",
        key_secret: "hPENXFGsA04PmvMdUyJ6FpSs",
        amount: totalPrice * 100, 
        currency: "INR",
        name: "HomeyCraft",
        description: "Payment for your order",
        handler: function (response) {
          resolve(response); 
        },
        prefill: {
          name: buyerName,
          email: userId,
          contact: contact
        },
        notes: {
          address: address
        },
        theme: {
          color: "#3399cc"
        }
      };
      var pay = new window.Razorpay(options);
      pay.on('payment.failed', (response) => {
        reject(response.error); 
      });
      pay.open();
    });
  };

  const handlePaymentSuccess = (order) => {
    const data = {
      USERId: userId,
      ...order
    };
    console.log(data);

    axios.post('http://localhost:10000/orders/success', data,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        console.log('Payment success and email sent', response.data);
        setOpenModal(true); 
      })
      .catch(error => {
        console.error('Error handling payment success:', error);
      });
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    navigate('/');
  };

  return (
<>
<Navbar></Navbar>
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Enter the details
      </Typography>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          const method = values.paymentMethod;
          handleOrderCreation(method, values, resetForm);
        }}
      >
        {({ values, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
          <Form>
            <Box mb={2}>
              <TextField
                fullWidth
                id="buyerName"
                name="buyerName"
                label="Name"
                value={values.buyerName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(values.buyerName && values.buyerName.length > 0 && validationSchema.fields.buyerName)}
                helperText={<ErrorMessage name="buyerName" component="div" style={{ color: 'red' }} />}
                variant="outlined"
              />
            </Box>
            <Box mb={2}>
              <TextField
                fullWidth
                id="contact"
                name="contact"
                label="Contact"
                value={values.contact}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(values.contact && values.contact.length > 0 && validationSchema.fields.contact)}
                helperText={<ErrorMessage name="contact" component="div" style={{ color: 'red' }} />}
                variant="outlined"
              />
            </Box>
            <Box mb={2}>
              <TextField
                fullWidth
                id="address"
                name="address"
                label="Address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(values.address && values.address.length > 0 && validationSchema.fields.address)}
                helperText={<ErrorMessage name="address" component="div" style={{ color: 'red' }} />}
                variant="outlined"
              />
            </Box>
            <input type="hidden" name="paymentMethod" value={values.paymentMethod} />
            <Box mt={3} display="flex" justifyContent="space-between">
              <Button
                type="button"
                fullWidth
                variant="contained"
                color="secondary"
                disabled={isLoading}
                onClick={() => {
                  setFieldValue('paymentMethod', 'cod');
                  setIsLoading(true);
                  handleSubmit();
                }}
                sx={{
                  color: '#fff',
                  background: 'linear-gradient(45deg, #FF5758 30%, #F50057)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057)',
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size="1rem" />
                ) : (
                  'Cash On Delivery'
                )}
              </Button>
              <Box width="1rem" />
              <Button
                type="button"
                fullWidth
                variant="contained"
                color="primary"
                disabled={isLoading}
                onClick={() => {
                  setFieldValue('paymentMethod', 'online');
                  setIsLoading(true);
                  handleSubmit();
                }}
                sx={{
                  color: '#fff',
                  background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: '#fff' }} />
                ) : (
                  'Pay Online'
                )}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={openModal}
        onClose={handleCloseModal}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={openModal}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              border: '2px solid #000',
              boxShadow: 24,
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 60, color: '#4caf50', marginBottom: '1rem' }} />
            <Typography id="transition-modal-title" variant="h6" component="h2">
              Order Confirmed
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              Your order has been successfully placed and a confirmation email has been sent to you.
            </Typography>
            <Box mt={2} display="flex" justifyContent="flex-end">
              <Button onClick={handleCloseModal} variant="contained" color="primary">
                Close
              </Button>
            </Box>
          </Box>
        </Fade>
      </Modal>
    </Container>
    <Footer/>

    </>
  );
  
};

export default BuyNow;

