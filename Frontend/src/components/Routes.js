import ReviewForm from './review/postReview';
import GotoProfile from './auth-profile/gotoProfile';
import {BrowserRouter , Route, Routes} from 'react-router-dom'
import Navbar from './auth-profile/navbar';
import Footer from './auth-profile/footer';
import ProfilePage from './auth-profile/profile';
import LandingPage from './Landing/LandingPage';
import DisplayByCat from './Landing/DisplayByCat';
import ProductList from './product/SellerDashboard';
import Cart from './cart-order/cart';
import BuyNow from './cart-order/BuyNow';
import Checkout from './cart-order/checkout';
import Seller from './cart-order/sellerOrders';
import MyOrders from './cart-order/myorders';
import UserLogin from './auth-profile/userLogin';


export default function Routing(){
    //const sellerIds = localStorage.getItem('sellerId')
    const quantity = localStorage.getItem('quantity')
  
    return(
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<LandingPage/>}/>
            <Route path='/gotoProfile' element={<GotoProfile/>}/>
            <Route path='/navbar' element={<Navbar/>}/>
            <Route path='/profile' element={<ProfilePage/>}/>
            <Route path='/footer' element={<Footer/>}/>
            <Route path='/postReview' element={<ReviewForm/>}/>
            <Route path='/category' element={<DisplayByCat/>}/>
            <Route path='/sellerDashboard' element={<ProductList/>}/>
            <Route path='/cart' element={<Cart qty={quantity}/>}/>
            <Route path='/BuyNow' element={<BuyNow/>}/>
            <Route path='/checkout' element={<Checkout/>}/>
            <Route path='/sellerOrders' element={<Seller/>}/>
            <Route path='/myorders' element={<MyOrders/>}/>
            <Route path='/postReview' element={<ReviewForm/>}/>
            <Route path='/userLogin' element={<UserLogin/>}/>
          </Routes>
        </BrowserRouter>
    )
}