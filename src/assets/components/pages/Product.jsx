import React from 'react'
import { Link } from 'react-router-dom'
import { product as productList } from '../../../data/productdata'
import axios from 'axios'
import { useEffect, useState } from 'react'
import Loading from '../common/Loading'

export default function Product() {
  let [categoryData, setCategoryData] = useState([]);
  let [brandData, setBrandData] = useState([]);
  let [price, setPrice] = useState([]);
  let [rating, setRating] = useState([]);
  let [discount, setDiscounts] = useState([]);
  let [products, setProducts] = useState([]);
  let [loadingProducts, setLoadingProducts] = useState(false);
 


  let getCategory = async () => {
    try {
      let apiRes = await axios.get(
        'https://wscubetech.co/ecommerce-api/categories.php',
      );
      let { data } = apiRes.data;
      setCategoryData(data ?? []);
    } catch (error) {
      console.error('Failed to load categories:', error);
      setCategoryData([]);
    }
  };

  let getBrands = async () => {
    try {
      let apiRes = await axios.get(
        'https://wscubetech.co/ecommerce-api/brands.php',
      );
      let { data } = apiRes.data;
      setBrandData(data ?? []);
    } catch (error) {
      console.error('Failed to load brands:', error);
      setBrandData([]);
    }
  };

  let getPrice = async () => {
    try {
      let apires = await axios.get(
        'https://wscubetech.co/ecommerce-api/price_ranges.php',
      );
      let { data } = apires.data;
      setPrice(data ?? []);
    } catch (err) {
      console.error('Failed to load price options:', err);
      setPrice([]);
    }
  };

  let getRating = async () => {
    try {
      let apires = await axios.get(
        'https://wscubetech.co/ecommerce-api/ratings.php',
      );
      let { data } = apires.data;
      setRating(data ?? []);
    } catch (err) {
      console.error('Failed to load rating options:', err);
      setRating([]);
    }
  };

  let getDiscount = async () => {
    try {
      let apires = await axios.get(
        'https://wscubetech.co/ecommerce-api/discounts.php',
      );
      let { data } = apires.data;
      setDiscount(data ?? []);
    } catch (err) {
      console.error('Failed to load discount options:', err);
      setDiscount([]);
    }
  };

  let loadProducts = async () => {
    setLoadingProducts(true);
    try {

      setProducts(productList);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    getCategory();
    getBrands();
    getPrice();
    getRating();
    getDiscount();
    loadProducts();
  }, []);

  return (
    <section>
      <h2 className="text-4xl font-bold text-gray-900 text-center">
        Our Products
      </h2>
      <section className="max-w-[1320px] mx-auto grid lg:grid-cols-[20%_auto] py-12 grid-cols-1 gap-10">
        <aside className="border border-[#ccc] p-5">
          <div className="flex justify-between">
            <h3>FILTERS</h3>
            <button>CLEAR ALL</button>
          </div>

          <div className="border border-[#ccc] p-3 h-[230px] overflow-y-auto mt-5">
            <h3 className="font-bold text-2xl">Categories</h3>
            <ul className="space-y-2 mt-4">
              {categoryData.map((obj, index) => {
                return (
                  <li key={index} className="flex items-center gap-2">
                    <input type="checkbox" /> {obj.name}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border border-[#ccc] p-3 h-[230px] overflow-y-auto mt-5">
            <h3 className="font-bold text-2xl">Brand</h3>
            <ul className="space-y-2 mt-4">
              {brandData.map((obj, index) => {
                return (
                  <li key={index} className="flex items-center gap-2">
                    <input type="checkbox" /> {obj.name}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border border-[#ccc] p-3 h-[200px] overflow-y-auto mt-5">
            <h3 className="font-bold text-2xl">Price</h3>
            <ul className="space-y-2 mt-4">
              {price.map((opt, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input type="checkbox" /> {opt}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#ccc] p-3 h-[200px] overflow-y-auto mt-5">
            <h3 className="font-bold text-2xl">Rating</h3>
            <ul className="space-y-2 mt-4">
              {rating.map((opt, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input type="checkbox" /> {opt}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#ccc] p-3 h-[200px] overflow-y-auto mt-5">
            <h3 className="font-bold text-2xl">Discount</h3>
            <ul className="space-y-2 mt-4">
              {discount.map((opt, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input type="checkbox" /> {opt}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="border border-[#ccc] p-5 min-w-0">
          <div className="flex justify-end mb-5">
            <select name="" className="border p-3" id="">
              <option value="">Sort by : Recommended</option>
              <option value="1">Name : A to Z</option>
              <option value="2">Name : Z to A</option>
              <option value="3">Price : Low to High</option>
              <option value="4">Price : High to Low</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {loadingProducts
              ? Array.from({ length: 8 }, (_, index) => <Loading key={index} />)
              : products.map((obj, index) => {
                return <ProductCard key={index} data={obj} />;
              })}
          </div>
        </div>
      </section>

    </section>
  );
}

function ProductCard({ data }) {
  let { title, thumbnail, description, id, price, rating } = data;
   let AddToCart = () => {
     alert(`Product with id  added to cart!`);
  };
  return (
    <figure className="shadow-2xl relative overflow-hidden rounded-lg bg-white">
      <Link to={`/product/${id}`} className="block">
        <img className="w-full h-64 object-cover" src={thumbnail} alt={title} />
        <div className="p-4">
          <h3 className="text-center text-lg font-semibold mb-2">{title}</h3>
          <p className="text-xl font-bold text-gray-900 text-center mb-3">
            ${price.toFixed(2)}
          </p>
          <div className="flex justify-center items-center gap-2 mb-4">
            <span className="text-lg font-bold">{rating}</span>
            <span className="text-yellow-500">★</span>
          </div>
          <button className="p-2 rounded-md bg-slate-100 py-2 text-sm font-medium">
            Read More
          </button>
        </div>
      </Link>

      <button className="absolute bottom-4 right-4 rounded-full bg-yellow-400 px-3 py-2 text-sm font-semibold" onClick={AddToCart}>
        Add To Cart
      </button>
    </figure>
  );
}
