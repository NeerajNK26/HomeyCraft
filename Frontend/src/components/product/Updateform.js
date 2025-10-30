import React from 'react';
import { useState,useEffect } from 'react';
import { Formik } from 'formik';
import { TextField, Button, Checkbox, FormControlLabel, Container, Paper, Typography, MenuItem } from '@mui/material';
import axios from 'axios';
const UpdateForm = ({ productId, handleClose, product }) => {
    console.log(productId);
    const [imageData, setImageData] = useState(null);
    const [showOfferPrice, setShowOfferPrice] = useState(product.offers === 'Yes');

    const [imageError, setImageError] = useState('');
    const [imageName, setImageName] = useState('');

    useEffect(() => {
       
        if (product.image) {
            setImageData(product.image);
        }
    }, [product.image]);
    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImageName(file.name);
            const reader = new FileReader();
           
            reader.onloadend = () => {
                const base64Data = reader.result.split(',')[1];
                setImageData(base64Data);
                setImageError('');
            };
            reader.readAsDataURL(file);
        }
    };
    const token = localStorage.getItem('userLogin')
    return (
        <Container maxWidth="md" style={{ marginTop: '20px', position: "absolute", top: "35px", left: "220px", maxHeight: 'calc(100vh - 60px)', overflowY: 'auto' }}>
            <Paper elevation={10} style={{ padding: '20px', borderRadius: "20px" }}>
                <Typography variant="h5" gutterBottom align="center" style={{ color: '#F50057' }}>
                    Update the product details
                </Typography>
                <br />
                <Formik
                    initialValues={{
                        productName: product.productName,
                        price: product.price,
                        catId: product.catId,
                        description: product.description,
                        sellerId: product.sellerId,
                        quantity: product.quantity,
                        colors: product.colors,
                        brandName: product.brandName,
                        giftOpt: product.giftOpt,
                        offers:product.offers,
                        offerPrice:product.offerPrice
                    }}
                    validate={(values) => {
                        const errors = {};
                        if (!values.productName) {
                            errors.productName = 'Required';
                        }
                        if (!values.price) {
                            errors.price = 'Required';
                        }
                        if (values.price < 100) {
                            errors.price = 'Price must be atleast 100';
                        }
                        else if (!Number.isInteger(Number(values.price))) {
                            errors.price = 'Price must be a number';
                        }
                        if (values.quantity < 1) {
                            errors.quantity = 'Quantity must be atleast 1';
                        }
                        if (!values.catId) {
                            errors.catId = 'Required';
                        }
                        if (!values.description) {
                            errors.description = 'Required';
                        }
                        if (!values.sellerId) {
                            errors.sellerId = 'Required';
                        }
                        if (!values.quantity) {
                            errors.quantity = 'Required';
                        }
                        else if (!Number.isInteger(Number(values.quantity))) {
                            errors.quantity = 'Quantity must be a number';
                        }
                        if (!imageData) {
                            setImageError('Image is required');
                            errors.image = 'Image is required';
                        }
                        if (!values.colors) {
                            errors.colors = 'Required';
                        }
                        if (!values.brandName) {
                            errors.brandName = 'Required';
                        }
                        if (!values.offers) {
                            errors.offers = 'Required';
                        }
                        if (values.offers === 'Yes') {
                            if (!values.offerPrice) {
                                errors.offerPrice = 'Required';
                            } else if (parseFloat(values.offerPrice) >= parseFloat(values.price)) {
                                errors.offerPrice = 'Offer price must be less than the original price';
                            } else if (!Number.isInteger(Number(values.offerPrice))) {
                                errors.offerPrice = 'OfferPrice must be a number';
                            }
                            else if (values.offerPrice < 50) {
                                errors.offerPrice = 'Offer price must be atleast 50 Rs';
                            }
                        }
                       

                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                        if (typeof values.colors === 'string') {
                            values.colors = [values.colors];
                        }
                        if (!values.giftOpt) {
                            values.giftOpt = false;
                        }
                        values.image = imageData;
                        console.log(values)
                        axios.put(`http://localhost:10000/api/protected/product/update/${productId}`, values, { headers: { Authorization: `Bearer ${token}` } }).then(function (response) {
                            alert("Product updated successfully!");
                            handleClose();
                            setSubmitting(false);
                        })
                            .catch(function (error) {
                                console.error('There was an error updating the product!', error);
                            });
                    }}
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <div style={{ display: 'flex', justifyContent: "space-between" }}>
                                <TextField
                                    fullWidth
                                    id="productName"
                                    name="productName"
                                    label="Product Name"
                                    value={formik.values.productName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.productName && Boolean(formik.errors.productName)}
                                    helperText={formik.touched.productName && formik.errors.productName}
                                    style={{ marginBottom: '10px', marginRight: "10px" }}
                                />
                                <TextField
                                    fullWidth
                                    id="price"
                                    name="price"
                                    label="Price"
                                    value={formik.values.price}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.price && Boolean(formik.errors.price)}
                                    helperText={formik.touched.price && formik.errors.price}
                                    style={{ marginBottom: '10px' }}
                                />
                            </div>
                            <TextField
                                fullWidth
                                select
                                id="catId"
                                name="catId"
                                label="Category"
                                value={formik.values.catId}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.catId && Boolean(formik.errors.catId)}
                                helperText={formik.touched.catId && formik.errors.catId}
                                style={{ marginBottom: '10px' }}
                            >
                                <MenuItem value={1}>Pottery</MenuItem>
                                <MenuItem value={2}>Bags</MenuItem>
                                <MenuItem value={3}>Jewellery and accessories</MenuItem>
                                <MenuItem value={4}>Clothing</MenuItem>
                                <MenuItem value={5}>Decor</MenuItem>
                                <MenuItem value={6}>Candle and Soaps</MenuItem>
                            </TextField>
                            <TextField
                                fullWidth
                                id="description"
                                name="description"
                                label="Description"
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.description && Boolean(formik.errors.description)}
                                helperText={formik.touched.description && formik.errors.description}
                                style={{ marginBottom: '10px' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <TextField
                                    fullWidth
                                    id="sellerId"
                                    name="sellerId"
                                    label="SellerId"
                                    value={formik.values.sellerId}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.sellerId && Boolean(formik.errors.sellerId)}
                                    helperText={formik.touched.sellerId && formik.errors.sellerId}
                                    style={{ marginBottom: '10px', marginRight: "10px" }}
                                    disabled
                                />

                                <TextField
                                    fullWidth
                                    id="quantity"
                                    name="quantity"
                                    label="Quantity"
                                    value={formik.values.quantity}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.quantity && Boolean(formik.errors.quantity)}
                                    helperText={formik.touched.quantity && formik.errors.quantity}
                                    style={{ marginBottom: '10px' }}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <TextField
                                    fullWidth
                                    id="colors"
                                    name="colors"
                                    label="Colors"
                                    value={formik.values.colors}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.colors && Boolean(formik.errors.colors)}
                                    helperText={formik.touched.colors && formik.errors.colors}
                                    style={{ marginBottom: '10px', marginRight: "10px" }}
                                />

                                <TextField
                                    fullWidth
                                    id="brandName"
                                    name="brandName"
                                    label="BrandName"
                                    value={formik.values.brandName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.brandName && Boolean(formik.errors.brandName)}
                                    helperText={formik.touched.brandName && formik.errors.brandName}
                                    style={{ marginBottom: '10px' }}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <TextField
                                    fullWidth
                                    id="offers"
                                    name="offers"
                                    select
                                    label="Offers - Yes/No"
                                    value={formik.values.offers}
                                    onChange={(e) => {
                                        formik.handleChange(e);
                                        setShowOfferPrice(e.target.value === 'Yes');
                                    }}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.offers && Boolean(formik.errors.offers)}
                                    helperText={formik.touched.offers && formik.errors.offers}
                                    style={{ marginBottom: '10px', marginRight: '10px' }}
                                >
                                    <MenuItem value="Yes">Yes</MenuItem>
                                    <MenuItem value="No">No</MenuItem>
                                </TextField>
                                {showOfferPrice && (
                                    <TextField
                                        fullWidth
                                        id="offerPrice"
                                        name="offerPrice"
                                        label="Offer Price"
                                        value={formik.values.offerPrice}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.offerPrice && Boolean(formik.errors.offerPrice)}
                                        helperText={formik.touched.offerPrice && formik.errors.offerPrice}
                                        style={{ marginBottom: '10px' }}
                                    />
                                )}

                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0px', gap: "10px" }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            id="giftOpt"
                                            name="giftOpt"
                                            checked={formik.values.giftOpt}
                                            onChange={formik.handleChange}
                                            color="primary"
                                        />
                                    }
                                    label="Gift Option"
                                />
                                {/* <label htmlFor="file-upload" style={{ border: '1px solid #ccc', display: 'inline-block', padding: '6px 12px', cursor: 'pointer', backgroundColor: '#fff', color: '#000', borderRadius: '4px', transition: 'background-color 0.3s ease' }}>
                                    Choose File
                                </label> */}
                                <input
                                    id="file-upload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    style={{ display: 'none' }}
                                    
                                />
                                <label htmlFor="file-upload" style={{ border: '1px solid #ccc', display: 'inline-block', padding: '6px 12px', cursor: 'pointer', backgroundColor: '#fff', color: '#000', borderRadius: '4px', transition: 'background-color 0.3s ease' }}>Choose File</label>
                                <Typography variant="body1" align="left">
                                    {imageName}
                                </Typography>

                            </div>
                            {imageError && <div style={{ color: 'red' }}>{imageError}</div>}

                          
                            <div align="center">
                                <Button type="submit" variant="contained" color="primary" style={{
                                    color: '#fff',
                                    background: 'linear-gradient(45deg, #FF5758 30%, #F50057 90%)',
                                    borderRadius: '20px',
                                    marginRight: '10px',
                                    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
                                }}>
                                    Update
                                </Button>
                            </div>
                        </form>
                    )}
                </Formik>
            </Paper>
        </Container>
    );
};

export default UpdateForm;
