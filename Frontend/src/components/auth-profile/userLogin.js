import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import { Modal } from 'react-bootstrap';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

import {
    Typography,
    FormControl,
    InputLabel,
    Input
} from '@material-ui/core';
import axios from 'axios';
import { toggle, toggleBack } from '../../features/counter/userLoginSlice'
import { setEmail, clearEmail } from '../../features/counter/userEmailSlice';
import { selectUserStatus } from '../../features/counter/userLoginSlice'
import { selectEmail } from '../../features/counter/userEmailSlice'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import ProfilePage from './profile';
import GotoProfile from './gotoProfile';
import { useNavigate } from 'react-router-dom';



export default function UserLogin() {

    //const isUserLoggedIn = useSelector(selectUserStatus);
    const Email = useSelector(selectEmail);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(true);
    const handleCloseModal = () => {
        setShowModal(false);
        navigate('/')
    }

    const [showSignupModal, setShowSignupModal] = useState(false);
    const handleCloseSignupModal = () => setShowSignupModal(false);

    const [user, setUser] = useState();
    const URL = "http://localhost:10000/api/v1/user/login"
    const URL2 = "http://localhost:10000/api/v1/user/register"
    const handleSignUp = () => {
        setShowSignupModal(true);
    };
    //console.log(isUserLoggedIn)
    const handleFormSubmitLogin = (events) => {
        //events.preventDefault();
        axios.post(URL, events)
            .then((response) => {
                //console.log(events)
                // alert('User logged successfully:', response.data);
               // toast.success("Login succesfull");
                console.log("response"+response.data.token,response.data.message)
                //dispatch(toggle());
                localStorage.setItem('userLogin',response.data.token);
                localStorage.setItem('userEmail',events.email)
                dispatch(setEmail(events.email));
               // console.log(isUserLoggedIn);
                console.log(Email);

                setShowModal(false);
                navigate('/')
            })
            .catch((error) => {
                if (error.response && error.response.status === 404) {
                    alert("User email/password is invalid");
                    toast.error("invalid username/password");
                } else {
                    console.error('Error in seller login:', error);
                }
            });

    };
    const handleFormSubmitSignup = (events) => {
        //events.preventDefault();
        axios.post(URL2, events)
            .then((response) => {
                console.log(events)
                alert('User registered successfully:', response.data);
                setUser(response.data);
                setShowSignupModal(false);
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
    const validationSchemaSignup = Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Required'),
        password: Yup.string().required('Required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password'), null], 'Passwords must match')
            .required('Required'),
        firstName: Yup.string().matches(/^[A-Za-z].{5,}$/, 'Name must be 5 letters').required('Required'),
        lastName: Yup.string().matches(/^[A-Za-z].{5,}$/, 'Name must be 5 letters').required('Required'),
        contactNumber: Yup.string().matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits').required('Required')
    });
    const validationSchemaLogin = Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Required'),
        password: Yup.string().required('Required'),
    });

    return (
        <>
            <div>
                {/* {setShowModal(true)} */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title style={{ alignItems: "center", color: "#FF5758" }}>User Login Page</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Formik
                        initialValues={{
                            email: '',
                            password: ''
                        }}
                        validationSchema={validationSchemaLogin}
                        onSubmit={handleFormSubmitLogin}
                    >

                        {({ errors, touched }) => (
                            <Form>
                                <FormControl fullWidth  >
                                    <InputLabel htmlFor="email">Email Address</InputLabel>
                                    <Field
                                        as={Input}
                                        id="email"
                                        name="email"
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
                                <div style={{ textAlign: "center" }}>
                                    <br />

                                    <Button variant="primary" type="submit" onSubmit={handleFormSubmitLogin} style={{
                                        color: '#fff',
                                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',

                                    }}>Login</Button>
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <br />
                                    <br />
                                    <h4>New User?</h4>
                                    <Button variant="link" style={{ color: "#FF5758" }} onClick={handleSignUp}>Sign UP</Button>

                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal.Body>
            </Modal>
            <Modal show={showSignupModal} onHide={handleCloseSignupModal}>
                <Modal.Header closeButton>
                    <Modal.Title style={{ alignItems: "center", color: "#FF5758" }}>Register User</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Formik
                        initialValues={{
                            email: '',
                            password: '',
                            confirmPassword: '',
                            firstName: '',
                            lastName: '',
                            contactNumber: '',
                        }}
                        validationSchema={validationSchemaSignup}
                        onSubmit={handleFormSubmitSignup}
                    >
                        {({ errors, touched }) => (
                            <Form>
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="email">Email Address</InputLabel>
                                    <Field
                                        as={Input}
                                        id="email"
                                        name="email"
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
                                <FormControl fullWidth >
                                    <InputLabel htmlFor="name">First Name</InputLabel>
                                    <Field
                                        as={Input}
                                        id="firstName"
                                        name="firstName"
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
                                    <Button variant="primary" type="submit" onSubmit={handleFormSubmitSignup} style={{
                                        color: '#fff',
                                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    }}>Register</Button>
                                    <br />
                                    <br />
                                    <Button variant="outline" type="submit" onClick={handleCloseSignupModal} style={{
                                        color: '#FF5758',
                                        variant: "outlined",
                                        borderRadius: '20px',
                                        marginRight: '10px',
                                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                    }}>Back</Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Modal.Body>
            </Modal>
            </div>
             
            {/* <Button onClick={handleLogin}> click here</Button> */}
        </>

    )
}