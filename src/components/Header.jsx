import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchProducts } from "../redux/slices/productSlice";

const Header = ({insideHome}) => {

  const dispatch = useDispatch();
  const userWishlist = useSelector(state=>state.wishlistResducer);
  const userCart = useSelector(state=>state.cartReducer);
  return (
    <header className="bg-gray-100 shadow-md py-3">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <Link to={'/'}><h1 className="text-2xl font-bold text-purple-700">Daily Cart</h1></Link>

        {/* Search Bar */}
        {insideHome && <div className="flex-1 mx-6">
          <input
            onChange={e=>dispatch(searchProducts(e.target.value.toLowerCase()))}
            type="text"
            placeholder="Search Products Here!"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>}

        {/* Right Icons */}
        <div className="flex space-x-4">
          <Link to={'/wishlist'}>
            <button className="flex items-center space-x-2 text-gray-700 hover:text-purple-700">
              <FaHeart />
              <span>Wishlist</span>
              <span className="bg-violet-400 text-black rounded-b-full">{userWishlist?.length}</span>
            </button>
          </Link>
          <Link to={'/cart'}>
            <button className="flex items-center space-x-2 text-gray-700 hover:text-purple-700">
              <FaShoppingCart />
              <span>Cart</span>
              <span className="bg-violet-400 text-black rounded-b-full">{userCart?.length}</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Navbar Links */}
      {/* <nav className="bg-gray-200 mt-3">
        <ul className="flex justify-center space-x-8 py-2 text-gray-700 font-medium">
          <li className="hover:text-purple-700 cursor-pointer">Home</li>
          <li className="hover:text-purple-700 cursor-pointer">Products</li>
          <li className="hover:text-purple-700 cursor-pointer">About</li>
          <li className="hover:text-purple-700 cursor-pointer">Contact</li>
        </ul>
      </nav> */}
    </header>
  );
};

export default Header;
