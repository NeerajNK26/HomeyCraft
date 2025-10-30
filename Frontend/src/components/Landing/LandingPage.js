import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, Modal } from '@mui/material';
import axios from 'axios';
import Navbar2 from './Navbar2';
import { Link, useNavigate } from 'react-router-dom';
import Pottery from '../assets/Pottery.jpg'
import Bags from '../assets/Bags.jpg'
import Jewellery from '../assets/jewellery.jpg'
import Clothing from '../assets/cothing.jpg'
import Decor from '../assets/Decoration.png'
import Candsoap from '../assets/candles and soaps.jpg'
import DisplayByCat from './DisplayByCat';
import DisplayOnClick from './DisplayOnClick';
import Slider from './sliderImage';
import { fontWeight } from '@mui/system';
import Footer from '../auth-profile/footer';
import Alert from 'react-bootstrap/Alert';

 
export var catid = '';
const LandingPage = () => {
  const [selectedCat, setSelectedCat] = useState("");
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedProductId,setSelectedProductId]=useState(false);
 
  const handleOpen = (productId) => {
      setShowForm(true);
      setSelectedProductId(productId)
  };
 const token = localStorage.getItem('userLogin')
 console.log(token); 
  const handleClose = () => {
      setShowForm(false);
  };
  useEffect(() => {
    axios.get(`http://localhost:10000/api/product/getOffers`,{headers: { Authorization: `Bearer ${token}` }})
      .then(response => {
        setProducts(response.data)
        console.log(1);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }, []);
 
  function setValue(val) {
    setSelectedCat(val);
    console.log("val",selectedCat);
    console.log("setValue:", val);
    catid = val;
    console.log("setcat:", catid);
    localStorage.setItem('catid', val);
  }


  const [cartProduct, setCartProduct] = useState([]);
  const navigate = useNavigate();
  const userState = localStorage.getItem('userLogin');
  const [amount, setAmount] = useState();
  
  const handleCart =(productId)=>{
    if(userState){
    console.log(productId)
        axios.get(`http://localhost:10000/api/product/${productId}`,{headers: { Authorization: `Bearer ${token}` }})
          .then(response => {
            setCartProduct(response.data);
            console.log(response)
            console.log(cartProduct);
            addToCart(cartProduct);
          })
          .catch(error => {
            console.error('Error fetching products:', error);
          });

          const addToCart = (product) => {
            setAmount(product.price)
            if (product.offers && product.offerPrice) {
              setAmount(product.offerPrice)
            }
          }
      
    const addCartProduct =
      {
        productId: productId,
        productName: cartProduct.productName,
        price: cartProduct.offerPrice || cartProduct.price,
        quantity: 1,
        userId:localStorage.getItem('userEmail'),
        sellerId: cartProduct.sellerId,
        imageData:cartProduct.image,
        customization: "No customization specified",
        productstatus:"processing"
      }
      console.log(addCartProduct)
    if(addCartProduct.productName != null && addCartProduct.productId !=null){
    axios.post('http://localhost:10000/cart/add',addCartProduct,{headers: { Authorization: `Bearer ${token}` }}).then((response)=>{
      alert("Item Added to cart")
      navigate('/cart')
    }).catch(error => {
      console.error('Error fetching products:', error);
    });  
  } 
}else{
navigate('/userLogin')
} 
}

  const handleBuyNow =(productid)=>{
    if(userState){
    localStorage.setItem('productId',productid)
    navigate('/BuyNow');
    }else{
      navigate('/userLogin')
      }
  }
 
 
  return (
    <>
    <section style={{ backgroundColor: "#eee", minHeight: "100vh" }}>
      <Navbar2 />
      <Slider/>
      <br />
<br/>
      <Typography variant="h4" style={{ textAlign: 'Center',fontWeight:"bold" }}>
        Crafted in India
      </Typography>
      <br/>
      <Typography variant="h4" style={{ textAlign: 'left',marginLeft:"50px",fontWeight:"bold" }}>
       Shop by Category
      </Typography>
      <br/>
      <div>
      <div align="center" style={{position:"absolute", left:"30px"}}>
      <Link to={`/category`} onClick={() => setValue("1")}>
        <img src={Pottery} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
    Pottery
    </div>
 
    <div align="center" style={{position:"absolute", left:"250px"}}>
      <Link to="/category" onClick={() => setValue("2")}>
        <img src={Bags} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
    Bags
    </div>
    <div align="center" style={{position:"absolute", left:"470px"}}>
      <Link to="/category" onClick={() => setValue("3")}>
        <img src={Jewellery} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
    Jewellery
    </div>
    <div align="center" style={{position:"absolute", left:"690px"}}>
      <Link to="/category" onClick={() => setValue("4")}>
        <img src={Clothing} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
    Clothing
    </div>
 
    <div align="center" style={{position:"absolute", left:"910px"}}>
      <Link to="/category" onClick={() => setValue("5")}>
        <img src={Decor} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
      Decoration
    </div>
 
    <div align="center" style={{position:"absolute", left:"1130px"}}>
      <Link to="/category" onClick={() => setValue("6")}>
        <img src={Candsoap} alt="Pottery" style={{ height: "150px", marginTop: "8px", width: "150px", borderRadius:"100px"}} />
      </Link>
      <br/>
      Candle & Soaps
    </div>
 
      </div>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <Typography variant="h4" style={{ textAlign: 'left', marginLeft: "60px", marginTop: "50px",fontWeight:"bold"  }}>
        Items with Offers
      </Typography>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: "20px", justifyContent: "center" }}>
        {products.map(product => (
          <Card key={product.productId} style={{ width: '250px', height: "370px", boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)', borderRadius: '10px', overflow: 'hidden', margin:"20px" }} >
            <CardContent style={{ padding: 0 }}>
              <img src={`data:image/jpeg;base64,${product.image}`} alt="Product Image" style={{ width: "100%", height: "200px", objectFit: 'cover' ,cursor:"pointer"}} onClick={() => handleOpen(product.productId)}/>
              <div style={{ padding: '8px' }}>
                <div align="center">
                <Typography variant="h7"style={{  fontWeight:"bold" ,textAlign: 'center', textTransform: 'camelcase'}}>
                  {product.productName}
                </Typography>
                </div>
                <div style={{ display: 'flex', justifyContent: "center", alignItems: 'center', marginBottom: '8px', gap: "7px" }}>
                  {product.offers && product.offerPrice ? (
                    <>
 
                      <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold' }}>
                        Rs. {product.offerPrice}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ textDecoration: 'line-through' }}>
                        Rs. {product.price}
                      </Typography>
                      <Typography color="textSecondary" variant="body2" style={{ color: "red" }} >
                        ({((product.price - product.offerPrice) / product.price * 100).toFixed(0)}%)
                      </Typography>
                    </>
                  ) : (
                    <Typography color="textPrimary" variant="body1" style={{ fontWeight: 'bold', textAlign: 'center' }}>
                      Rs {product.price}
                    </Typography>
                  )}
                </div>
                <div>
                  <Button
                    variant="contained"
                    onClick={() => handleCart(product.productId)}
                    color="primary"
                    size="small"
                    style={{
                      color: '#000000',
                      background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                      borderRadius: '20px',
                      marginBottom: '10px',
                      boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                      transition: 'background-color 0.3s ease',
                      width: '100%'
                    }}
                    
                  >
                    <span style={{ padding: "5px" }}>+</span> Add To Cart
                  </Button>
 
                  <Button
                    variant="contained"
                    onClick={() => handleBuyNow(product.productId)}
                    color="primary"
                    size="small"
                    style={{
                      color: '#000000',
                      background: 'linear-gradient(45deg, #FFFFFF 30%, #FFFFFF 90%)',
                      borderRadius: '20px',
                      boxShadow: '0 0 0 1px ,rgba(18, 18, 18, .1) 0 6px 10px',
                      transition: 'background-color 0.3s ease',
                      width: '100%'
                    }}
                  >
                    <span style={{ padding: "5px" }}>+</span> Buy Item
                  </Button>
                </div>
 
 
              </div>
            </CardContent>
          </Card>
 
        ))}
      </div>
      <Modal
                open={showForm}
                onClose={handleClose}
                aria-labelledby="add-product-form"
                aria-describedby="form-to-add-new-product"
            >
                <div>
                    <DisplayOnClick selectedProductId={selectedProductId}/>
                </div>
            </Modal>
            <div>
              <Footer/>
            </div>
    </section>
    </>
  );
};
 
export default LandingPage;