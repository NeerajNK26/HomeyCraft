import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Button, Modal } from '@mui/material';
import logohomey from '../assets/logohomey3.png';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const userLogout = () => {
        
        //navigate('/gotoProfile');
        localStorage.removeItem('userLogin');
        localStorage.removeItem('sellerId');
        navigate('/')
        //return <Redirect to={'/'} />;
        
    }       
    const seeMyOrders =() => {
        navigate('/myorders')
    }

    // useEffect(() => {
    //     const isUserLoggedIn = localStorage.getItem('userLogin');
    //     if (!isUserLoggedIn) {
    //         navigate('/');
    //     }
    // }, [userLogout]);

    return (
        <AppBar position="static" style={{ backgroundColor: '#FFFFFF', height: "90px" }}>
            <Toolbar>
             <Link to="/">
                <img src={logohomey} alt="Homeycraft logo" style={{ height: "80px", marginTop: "8px", width: "300px" }} />
                </Link>
                <div style={{ marginLeft: 'auto', marginTop: 20 }}>
                    <Button 
                        onClick={seeMyOrders}
                        style={{
                        color: '#fff',
                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                        borderRadius: '20px',
                        marginRight: '10px',
                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                    }}>Order History</Button>
                    <Button style={{
                        color: '#fff',
                        background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                        borderRadius: '20px',
                        marginRight: '10px',
                        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                    }} onClick={userLogout} >Logout</Button>
                </div>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
