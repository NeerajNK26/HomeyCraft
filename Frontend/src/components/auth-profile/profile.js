import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import craftBusinessImage from '../images/craft.png';
import { Modal } from 'react-bootstrap';
import {
    MDBCol,
    MDBContainer,
    MDBRow,
    MDBCard,
    MDBCardText,
    MDBCardBody,
    MDBCardImage,
    MDBBtn,
    MDBCardTitle
} from 'mdb-react-ui-kit';
import {
    Typography,
    FormControl,
    InputLabel,
    Input
} from '@material-ui/core';
import { Formik, Form, Field} from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { toggleSeller, toggleSellerBack } from '../../features/counter/sellerLoginSlice'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { selectSellerStatus } from '../../features/counter/sellerLoginSlice';
import Navbar from './navbar';
import Footer from './footer';
import { toggle, toggleBack } from '../../features/counter/userLoginSlice'
import { setEmail, clearEmail } from '../../features/counter/userEmailSlice';
import { setSellerId,clearSellerId } from '../../features/counter/sellerIdSlice';
import { selectUserStatus } from '../../features/counter/userLoginSlice'
import { selectSellerId } from '../../features/counter/sellerIdSlice';
import { selectEmail } from '../../features/counter/userEmailSlice';
import { useNavigate } from 'react-router-dom';
import LandingPage from '../Landing/LandingPage';
import GotoProfile from './gotoProfile';
import UserLogin from './userLogin';

const URL3 = "http://localhost:10000/api/v1/user/update"
const URL4 = "http://localhost:10000/api/v1/user/update/password"
const URL = "http://localhost:10000/api/v1/user/get";
const URL2 = "http://localhost:10000/api/v1/seller/get"
const URL5 = "http://localhost:10000/api/v1/seller/login"
const URL6 = "http://localhost:10000/api/v1/seller/register"



export default function ProfilePage() {

    const [user, setUser] = useState([]);
    const [seller, setSeller] = useState();
    //const isUserLoggedIn = useSelector(selectUserStatus);
    const email = localStorage.getItem('userEmail')
    const Email = useSelector(selectEmail);
    const isSellerLoggedIn = useSelector(selectSellerStatus);
    const userState = localStorage.getItem('userLogin');
    const sellerId = localStorage.getItem('sellerId')
    const dispatch = useDispatch();
    useEffect(() => {
        axios.get(`${URL}/${email}`)
            .then((response) => {
                setUser(response.data);
                //console.log(response.data);
            })
            .catch((error) => console.error('Error fetching user data:', error));

    },[]);

    useEffect(() => {
        axios.get(`${URL2}/${email}`)
            .then((response) => {
                setSeller(response.data);
                //console.log(response.data);
                // if(response.data.sellerId != sellerId)
                //     {
                //         localStorage.removeItem('sellerId')
                //     }
            })
            .catch((error) => console.error('Error fetching seller data:', error));
    });

    const [showModal, setShowModal] = useState(false);
    const handleCloseModal = () => setShowModal(false);
    const [showSellerModal, setShowSellerModal] = useState(false);
    const handleCloseSellerModal = () => setShowSellerModal(false);
    const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
    const handleCloseChangePasswordModal = () => setShowChangePasswordModal(false);
    const [showSellerRegisterModal, setShowSellerRegisterModal] = useState(false);
    const handleCloseSellerRegisterModal = () => setShowSellerRegisterModal(false);

    const handleSellerRegister = () => {
        setShowSellerRegisterModal(true);
    };
    const handleUpdateProfile = () => {
        setShowModal(true);
    };
    const handleSeller = () => {
        setShowSellerModal(true);
    };
    const handleOpenChangePasswordModal = () => {
        setShowChangePasswordModal(true);
    };

    const handleFormSubmit = (user) => {
        //event.preventDefault();

        setUser(user);
        axios.put(`${URL3}/${email}`, user)
            .then((response) => {
                alert('User profile updated successfully:', response.data);
                setShowModal(false);
            })
            .catch((error) => {
                console.error('Error in updating User profile :', error);
            });
    };
    
    const handleChangePassword = (event) => {
        // event.preventDefault();
            axios.put(`${URL4}/${Email}/${event.newPassword}`, event)
                .then((response) => {
                    alert('Password updated successfully:', response.data);
                    setShowChangePasswordModal(false); 
                })
                .catch((error) => {
                    console.error('Error updating password:', error);
                });

    };

    const handleLoginForSeller = (event) => {
        //event.preventDefault();
        axios.post(URL5, event)
            .then((response) => {
                
                console.log(response.data);
                dispatch(toggleSeller());
                dispatch(setSellerId(event.sellerId));
                setShowSellerModal(false);
                localStorage.setItem('sellerId',event.sellerId)
                localStorage.setItem('sellerLogin',response.data.token);
            })
            .catch((error) => {
                console.log(event)
                if (error.response.status === 404) {
                    alert("Seller id/password is invalid");
                } else {
                    console.error('Error in seller login:', error);
                }
            });

    };
    
    const handleSellerRegisterSubmit = (event) => {
        //event.preventDefault();
        setSeller(event);
            axios.post(`${URL6}/${email}`, event)
                .then((response) => {
                    //alert('Seller registered successfully:', response.data);
                    //setSeller
                    dispatch(setSellerId(response.data.sellerId))
                    //localStorage.setItem('sellerId',event.sellerId)
                    //localStorage.removeItem('sellerId')
                    
                    setShowSellerRegisterModal(false); 
                })
                .catch((error) => {
                    if(error.response.status === 409){
                        alert("User already exists with the provided email")
                    }
                    else{
                    console.log('Error in seller registration :', error);
                    }
                });
        
    };
    
    const validationSchemaUpdate = Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Required'),
        firstName: Yup.string().matches(/^[A-Za-z].{5,}$/, 'Name must be 5 letters').required('Required'),
        lastName: Yup.string().matches(/^[A-Za-z].{5,}$/, 'Name must be 5 letters').required('Required'),
        contactNumber: Yup.string().matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits').required('Required')
    });
    const validationSchemaSellerLogin = Yup.object().shape({
        sellerId: Yup.string().matches(/^\d+$/, 'Seller id must contain only numbers').required('Required'),
        password: Yup.string().required('Required'),
    });
    const validationSchemaPasswordChange = Yup.object({
        oldPassword: Yup.string().required('Old password is required'),
        newPassword: Yup.string()
            .required('New password is required'),
        confirmNewPassword: Yup.string()
            .required('Confirm new password is required')
            .oneOf([Yup.ref('newPassword')], 'Passwords must match'),
    });
    const validationSchemaSellerRegister = Yup.object().shape({
        businessName: Yup.string().required('Business name is required'),
        email: Yup.string().email('Invalid email format').required('Email is required'),
        password: Yup.string().required('Password is required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password'), null], 'Passwords must match')
            .required('Required'),
        contactNumber: Yup.string().matches(/^\d{10}$/, 'Contact number must be 10 digits').required('Contact number is required'),
        address: Yup.string().required('Address is required'),
        state: Yup.string().required('State is required'),
        pincode: Yup.string().matches(/^\d{6}$/, 'Pincode must be 6 digits').required('Pincode is required'),
    });

    const sellerLogout = () => {
        dispatch(toggleSellerBack())
       // console.log(SellerId);
        dispatch(clearSellerId())
        console.log(isSellerLoggedIn)
        //console.log(SellerId);
        localStorage.removeItem('sellerId')
        localStorage.removeItem('sellerLogin')
        navigate('/profile')
    }
    const navigate = useNavigate();
    const gotodashboard = () =>{
        navigate('/sellerDashboard')
    }
    const seeMyOrders = () => {
        navigate('/sellerOrders')
    }
    //console.log(isUserLoggedIn)
    
    return (
        <section style={{ backgroundColor: '#eee' }}>
        {userState ? (
            <div>
            <Navbar />
            <br />
            <MDBContainer className="py-1">
                <MDBRow>
                    <MDBCol lg="4">
                        <MDBCard className="mb-3">
                            <MDBCardBody className="text-center">
                                <MDBCardImage
                                    src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp"
                                    alt="avatar"
                                    className="rounded-circle"
                                    style={{ width: '174px' }}
                                    fluid />
                                <h4 className="text-muted mb-1">Hola, </h4>
                                <h3 className="text-muted mb-4">{user.firstName} !</h3>
                                <div className="d-flex justify-content-center mb3">
                                    <MDBBtn outline className='mx-1' color='danger' onClick={handleUpdateProfile} style={{
                                        color: '#FF5758',
                                        variant: "outlined",
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    }}

                                    >Update Profile</MDBBtn>

                                    <MDBBtn outline className='mx-1' color='danger' onClick={handleOpenChangePasswordModal} style={{
                                        color: '#FF5758',
                                        variant: "outlined",
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    }}>Change Password</MDBBtn>
                                </div>
                            </MDBCardBody>
                        </MDBCard>


                        <Modal show={showModal} onHide={handleCloseModal}>
                            <Modal.Header closeButton>
                                <Modal.Title>Update Profile</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <Formik
                                    initialValues={{
                                        email: user.email,
                                        firstName: user.firstName,
                                        lastName: user.lastName,
                                        contactNumber: user.contactNumber,
                                    }}
                                    validationSchema={validationSchemaUpdate}
                                    onSubmit={handleFormSubmit}
                                >
                                    {({ errors, touched , handleChange}) => (
                                        <Form>
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="email">Email Address</InputLabel>
                                                <Field
                                                    as={Input}
                                                    id="email"
                                                    name="email"
                                                    error={errors.email && touched.email}
                                                    disabled
                                                />
                                                {errors.email && touched.email && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.email}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="firstName">First Name</InputLabel>
                                                <Field
                                                    as={Input}
                                                    id="firstName"
                                                    name="firstName"
                                                    onChange={handleChange}
                                                    error={errors.firstName && touched.firstName}
                                                />
                                                {errors.firstName && touched.firstName && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.firstName}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="name">Last Name</InputLabel>
                                                <Field
                                                    as={Input}
                                                    id="lastName"
                                                    name="lastName"
                                                    onChange={handleChange}
                                                    error={errors.lastName && touched.lastName}
                                                />
                                                {errors.lastName && touched.lastName && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.lastName}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth>
                                                <InputLabel htmlFor="mobileNumber">Contact Number</InputLabel>
                                                <Field
                                                    as={Input}
                                                    id="contactNumber"
                                                    name="contactNumber"
                                                    onChange={handleChange}
                                                    error={errors.contactNumber && touched.contactNumber}
                                                />
                                                {errors.contactNumber && touched.contactNumber && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.contactNumber}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <div style={{ textAlign: "center" }}>
                                                <Button variant="primary" type="submit" onSubmit={handleChange} style={{
                                                    color: '#fff',
                                                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                                    borderRadius: '20px',
                                                    marginRight: '10px',
                                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                                }}>Update</Button>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
                            </Modal.Body>
                        </Modal>

                        <Modal show={showSellerModal} onHide={handleCloseSellerModal}>
                            <Modal.Header closeButton>
                                <Modal.Title>Seller Login</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <Formik
                                    initialValues={{
                                        sellerId: '',
                                        password: ''
                                    }}
                                    validationSchema={validationSchemaSellerLogin}
                                    onSubmit={handleLoginForSeller}
                                >

                                    {({ errors, touched}) => (
                                        <Form>
                                            <FormControl fullWidth  >
                                                <InputLabel htmlFor="sellerId">Seller Id</InputLabel>
                                                <Field
                                                    as={Input}
                                                    id="sellerId"
                                                    name="sellerId"
                                                    error={errors.sellerId && touched.sellerId}
                                                    
                                                    
                                                    
                                                />
                                                {errors.sellerId && touched.sellerId && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.sellerId}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="password">Password</InputLabel>
                                                <Field
                                                    as={Input}
                                                    type="password"
                                                    id="password"
                                                    name="password"
                                                    error={errors.password && touched.password}
                                                />
                                                {errors.password && touched.password && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.password}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <div style={{ textAlign: "center" }}>
                                                <br />

                                                <Button variant="primary" type="submit" onSubmit={handleLoginForSeller} style={{
                                                    color: '#fff',
                                                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                                    borderRadius: '20px',
                                                    marginRight: '10px',
                                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',

                                                }}>Login</Button>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
                            </Modal.Body>
                        </Modal>
                        <Modal show={showChangePasswordModal} onHide={handleCloseChangePasswordModal}>
                            <Modal.Header closeButton>
                                <Modal.Title>Change Password</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                                <Formik
                                    initialValues={{
                                        oldPassword: '',
                                        newPassword: '',
                                        confirmNewPassword: '',
                                    }}
                                    validationSchema={validationSchemaPasswordChange}
                                    onSubmit={handleChangePassword}
                                >
                                     {({ errors, touched }) => (
                                    <Form>
                                    <FormControl fullWidth  >
                                                <InputLabel htmlFor="oldPassword">Old Password</InputLabel>
                                                <Field
                                                    as={Input}
                                                    type="password"
                                                    id="oldPassword"
                                                    name="oldPassword"
                                                    error={errors.oldPassword && touched.oldPassword}
                                                />
                                                {errors.oldPassword && touched.oldPassword && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.oldPassword}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="newPassword">New Password</InputLabel>
                                                <Field
                                                    as={Input}
                                                    type="password"
                                                    id="newPassword"
                                                    name="newPassword"
                                                    error={errors.newPassword && touched.newPassword}
                                                />
                                                {errors.newPassword && touched.newPassword && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.newPassword}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <br />
                                            <br />
                                            <FormControl fullWidth >
                                                <InputLabel htmlFor="confirmNewPassword">Confirm New Password</InputLabel>
                                                <Field
                                                    as={Input}
                                                    type="password"
                                                    id="confirmNewPassword"
                                                    name="confirmNewPassword"
                                                    error={errors.confirmNewPassword && touched.confirmNewPassword}
                                                />
                                                {errors.confirmNewPassword && touched.confirmNewPassword && (
                                                    <Typography variant="caption" color="error">
                                                        {errors.confirmNewPassword}
                                                    </Typography>
                                                )}
                                            </FormControl>
                                            <div style={{ textAlign: "center" }}>
                                                <br />
                                        <Button variant="primary" type="submit" style={{
                                            color: '#fff',
                                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                            borderRadius: '20px',
                                            marginRight: '10px',
                                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                        }}>Change Password</Button>
                                        </div>
                                    </Form>
                                    )}
                                </Formik>
                            </Modal.Body>
                        </Modal>

                    </MDBCol>
                    <MDBCol lg="8">
                        <MDBCard className="mb-4">
                            <div className="text-center">
                                <br />
                                <MDBCardTitle sm="3" style={{fontSize:"30px"}}>
                                    My Profile
                                </MDBCardTitle>
                            </div>
                            <MDBCardBody>
                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>First Name</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{user.firstName}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />
                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>Second Name</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{user.lastName}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />
                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>Email Id</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{user.email}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />
                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>Contact Number</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{user.contactNumber}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />
                                    <MDBRow>
                                        <MDBCol sm="3">
                                            <MDBCardText>Seller Id</MDBCardText>
                                        </MDBCol>
                                        <MDBCol sm="9">
                                            {seller ?(
                                            <MDBCardText className="text-muted">{seller.sellerId}</MDBCardText>
                                            ):(
                                                <MDBCardText >Business not registered</MDBCardText>
                                            )
                                            }
                                        </MDBCol>
                                    </MDBRow>
                            </MDBCardBody>
                        </MDBCard>
                        {(seller && sellerId ) ? (
                            <MDBCard className="mb-4">
                                <div className="text-center">
                                    <br />
                                    <MDBCardTitle sm="3">
                                        <h2>My Business</h2>
                                    </MDBCardTitle>
                                </div>
                                <MDBCardBody>
                                    <MDBRow>
                                        <MDBCol sm="3">
                                            <MDBCardText>Business Name</MDBCardText>
                                        </MDBCol>
                                        <MDBCol sm="9">
                                            <MDBCardText className="text-muted">{seller.businessName}</MDBCardText>
                                        </MDBCol>
                                    </MDBRow>
                                    <hr />
                                    <MDBRow>
                                        <MDBCol sm="3">
                                            <MDBCardText>Seller Id</MDBCardText>
                                        </MDBCol>
                                        <MDBCol sm="9">
                                            <MDBCardText className="text-muted">{sellerId}</MDBCardText>
                                        </MDBCol>
                                    </MDBRow>
                                    <hr />
                                    <MDBRow>
                                        <MDBCol sm="3">
                                            <MDBCardText>Contact Number</MDBCardText>
                                        </MDBCol>
                                        <MDBCol sm="9">
                                            <MDBCardText className="text-muted">{seller.contactNumber}</MDBCardText>
                                        </MDBCol>
                                    </MDBRow>
                                    <hr />
                                    <MDBRow>
                                        <MDBCol sm="3">
                                            <MDBCardText>Address</MDBCardText>
                                        </MDBCol>
                                        <MDBCol sm="9">
                                            <MDBCardText className="text-muted">{seller.address}</MDBCardText>
                                            <MDBCardText className="text-muted">{seller.state}</MDBCardText>
                                            <MDBCardText className="text-muted">{seller.pincode}</MDBCardText>
                                        </MDBCol>
                                    </MDBRow>
                                    <hr />
                                    <div className="d-flex justify-content-center mt-4"> {/* Added wrapper div with Flexbox */}
                                        <Button variant="primary" className="me-2" style={{
                                            color: '#fff',
                                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                            borderRadius: '20px',
                                            marginRight: '10px',
                                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                        }} onClick={gotodashboard}>Manage my product</Button> {/* Added margin class me-2 for spacing */}
                                        <Button 
                                            onClick={seeMyOrders}
                                            variant="primary" style={{
                                            color: '#fff',
                                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                            borderRadius: '20px',
                                            marginRight: '10px',
                                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                        }}>My orders</Button>
                                        <Button variant="outlined" style={{
                                            color: '#fff',
                                            background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                            borderRadius: '20px',
                                            marginRight: '10px',
                                            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                        }} onClick={sellerLogout}>Logout</Button>
                                    </div>
                                </MDBCardBody>
                            </MDBCard>
                        ) : (
                            <div>
                            </div>
                        )}

                    </MDBCol>
                </MDBRow>
            </MDBContainer>
            <Modal show={showSellerRegisterModal} onHide={handleCloseSellerRegisterModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Seller Registration</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Formik
                        initialValues={{
                            businessName:'',
                            email: user.email,
                            password: '',
                            confirmPassword: '',
                            contactNumber: '',
                            address: '',
                            state:'',
                            pincode:''
                        }}
                        validationSchema={validationSchemaSellerRegister}
                        onSubmit={handleSellerRegisterSubmit}
                    >
                        {({ errors, touched }) => (
                            <Form>
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="businessName">Business name</InputLabel>
                                    <Field
                                        as={Input}
                                        id="businessName"
                                        name="businessName"
                                        error={errors.businessName && touched.businessName}
                                    />
                                    {errors.businessName && touched.businessName && (
                                        <Typography variant="caption" color="error">
                                            {errors.businessName}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="email">Email id</InputLabel>
                                    <Field
                                        as={Input}
                                        id="email"
                                        name="email"
                                        disabled
                                        error={errors.email && touched.email}
                                    />
                                    {errors.email && touched.email && (
                                        <Typography variant="caption" color="error">
                                            {errors.email}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="password">Password</InputLabel>
                                    <Field
                                        as={Input}
                                        type="password"
                                        id="password"
                                        name="password"
                                        error={errors.password && touched.password}
                                    />
                                    {errors.password && touched.password && (
                                        <Typography variant="caption" color="error">
                                            {errors.password}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="confirmPassword">
                                        Confirm Password
                                    </InputLabel>
                                    <Field
                                        as={Input}
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        error={errors.confirmPassword && touched.confirmPassword}
                                    />
                                    {errors.confirmPassword && touched.confirmPassword && (
                                        <Typography variant="caption" color="error">
                                            {errors.confirmPassword}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth>
                                    <InputLabel htmlFor="mobileNumber">Contact Number</InputLabel>
                                    <Field
                                        as={Input}
                                        id="contactNumber"
                                        name="contactNumber"
                                        error={errors.contactNumber && touched.contactNumber}
                                    />
                                    {errors.contactNumber && touched.contactNumber && (
                                        <Typography variant="caption" color="error">
                                            {errors.contactNumber}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="address">Street and City</InputLabel>
                                    <Field
                                        as={Input}
                                        id="address"
                                        name="address"
                                        error={errors.address && touched.address}
                                    />
                                    {errors.address && touched.address && (
                                        <Typography variant="caption" color="error">
                                            {errors.address}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="state">State</InputLabel>
                                    <Field
                                        as={Input}
                                        id="state"
                                        name="state"
                                        error={errors.state && touched.state}
                                    />
                                    {errors.state && touched.state && (
                                        <Typography variant="caption" color="error">
                                            {errors.state}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <FormControl fullWidth>
                                    <InputLabel htmlFor="pincode">Pincode</InputLabel>
                                    <Field
                                        as={Input}
                                        id="pincode"
                                        name="pincode"
                                        error={errors.pincode && touched.pincode}
                                    />
                                    {errors.pincode && touched.pincode && (
                                        <Typography variant="caption" color="error">
                                            {errors.pincode}
                                        </Typography>
                                    )}
                                </FormControl>
                                <br />
                                <br />
                                <div style={{ textAlign: "center" }}>
                                    <Button variant="primary" type="submit" onSubmit={handleSellerRegisterSubmit} style={{
                                        color: '#fff',
                                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    }}>Register</Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal.Body>
            </Modal>
            <div className="d-flex justify-content-center ">
                {!seller ? (<Card style={{ width: '600px' }}>
                    <div className="row g-0">
                        <div className="col-md-5">
                            <Card.Img variant="top" src={craftBusinessImage} style={{ height: '100%', width: '100%' }} />
                        </div>
                        <div className="col-md-7">
                            <br />
                            <br />
                            <Card.Body>
                                <Card.Title>Start Business ?</Card.Title>
                                <Card.Text>
                                    <br />
                                    <br />
                                    The platform provides way to earn extra income for those who want to build business
                                    having enthusiasm and passionate about crafting.
                                    <br />
                                    <br />
                                </Card.Text>
                                <Button style={{
                                    color: '#fff',
                                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                    borderRadius: '20px',
                                    marginRight: '10px',
                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                }} onClick={handleSellerRegister}>Register business</Button>
                            </Card.Body>
                        </div>

                    </div>
                </Card>) : (
                    <div></div>
                )}


                {(seller && !sellerId  ) ? (<Card style={{ width: '600px' }}>
                    <div className="row g-0">
                        <div className="col-md-5">
                            <Card.Img variant="top" src={craftBusinessImage} style={{ height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div className="col-md-7">
                            <br />
                            <br />
                            <Card.Body>
                                <Card.Title>Manage your business</Card.Title>
                                <Card.Text>
                                    <br />
                                    <br />
                                    The platform provides a way to earn extra income for those who want to build a business having enthusiasm and passion for crafting.
                                    <br />
                                    <br />
                                </Card.Text>
                                <Button variant="primary" onClick={handleSeller} style={{
                                    color: '#fff',
                                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                    borderRadius: '20px',
                                    marginRight: '10px',
                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                }}>Login to business</Button>
                            </Card.Body>


                        </div>

                    </div>
                </Card>
                ) : (
                    <div></div>
                )}
            </div>
            <br />
            <br />
            <Footer />
            </div>
        ): (
            <div></div>
                )}
            
        </section>

    );
}