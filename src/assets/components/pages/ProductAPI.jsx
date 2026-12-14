import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Loading from "../common/Loading";
import { Link } from "react-router-dom";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';
import { CartContext } from "../../../MainContext/MainContext";

export default function ProductAPI() {
  let [categoryData, setCategoryData] = useState([]);
  let [brandData, setBrandData] = useState([]);
  let [productData, setProductData] = useState([]);
  let [loading, setLoading] = useState(false);
  let [sorting, setSorting] = useState("");
  let [categoryFilter, setCategoryFilter] = useState([]);
  let [brandFilter, setBrandFilter] = useState([]);
  let [currentPage, setCurrentPage] = useState(1);
  let [totalPages, setTotalPages] = useState("");
  let [limit, setLimit] = useState("");

  let getCategory = async () => {
    let apiRes = await axios.get(
      `https://wscubetech.co/ecommerce-api/categories.php`,
    );
    let apiData = apiRes.data;
    let { data } = apiData;
    setCategoryData(data);
  };

  let getBrands = async () => {
    let apiRes = await axios.get(
      `https://wscubetech.co/ecommerce-api/brands.php`,
    );
    let apiData = apiRes.data;
    let { data } = apiData;
    setBrandData(data);
  };

  let getProducts = () => {
    setLoading(true)
    axios
      .get(`https://wscubetech.co/ecommerce-api/products.php`,{
        params: {

          page: currentPage,

          limit: limit,

          sorting: sorting,

          price_from: null,

          price_to: null,

          discount_from: null,

          discount_to: null,

          name: null,

          rating: null,

          brands: brandFilter.join(","),

          categories: categoryFilter.join(","),

        }
  })
      .then((res) => res.data)
      .then((finalRes) => {
        setTotalPages(finalRes.total_pages);
        setLimit(finalRes.limit);
        let { data } = finalRes;
        setProductData(data);
         setLoading(false)
      });


  };

  useEffect(() => {
    getProducts();
  }, [sorting , categoryFilter , brandFilter, currentPage]); 

  useEffect(() => {
    getCategory();
    getBrands();
  }, []);

  return (
    <section className="grid lg:grid-cols-[20%_auto] py-12 grid-cols-1  gap-10">
      <aside className="border-1 border-[#ccc]">
        <div className="flex justify-between p-3">
          <h3> FILTERS </h3>
          <button>CLEAR ALL</button>
        </div>

        <div className="border-1 border-[#ccc] p-3 h-[230px] overflow-y-scroll">
          <h3 className="font-bold text-2xl">Categories</h3>
          <ul>
            {categoryData.map((obj, index) => {
              return (
                <li key={index}>
                  <input
                    type="checkbox"
                    value={obj.slug}
                    checked={categoryFilter[0] === obj.slug}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setCategoryFilter([obj.slug]);
                      } else {
                        setCategoryFilter([]);
                      }
                    }}
                  /> {obj.name}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="border-1 border-[#ccc] p-3 h-[230px] overflow-y-scroll">
          <h3 className="font-bold text-2xl">Brand</h3>
          <ul>
            {brandData.map((obj, index) => {
              return (
                <li key={index}>
                  <input
                    type="checkbox"
                    value={obj.slug}
                    checked={brandFilter[0] === obj.slug}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setBrandFilter([obj.slug]);
                      } else {
                        setBrandFilter([]);
                      }
                    }}
                  /> {obj.name}
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
      <div className="border-1 border-[#ccc] p-5">
        <div className="flex justify-end">
          <select name="" onChange={(e) => setSorting(e.target.value)} className="border-1 p-3" id="">
            <option value="">Sort by : Recommended</option>
            <option value="1">Name : A to Z</option>
            <option value="2">Name : Z to A</option>
            <option value="3">Price : Low to High</option>
            <option value="4">Price : High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-4 gap-4 mt-5">
            <Loading />
            <Loading />
            <Loading />
            <Loading />
            <Loading />
            <Loading />
            <Loading />
            <Loading />
          </div>
        ) : (
          <div className="grid  gap-4 mt-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {productData.map((obj, index) => {
              return <ProdDuctCard productData={obj} key={index} />;
            })}
          </div>
        )}
        <div className="py-3 bg-white text-black">
         <ResponsivePagination
      current={currentPage}
      total={totalPages}
      onPageChange={setCurrentPage}
      pageClassName="bg-white text-black px-3 py-1 rounded-md"
      activePageClassName="bg-white text-black"
      
    />
    </div>
      </div>
    </section>
  );
}

function ProdDuctCard({ productData }) {
  let { id, name, description, price, image } = productData;
  let { setCart } = useContext(CartContext);
  let AddToCart = () => {
     let CartObj = {
      id: id,
      name: name,
      price: price,
      image: image,
      description: description,
      qty: 1,
     }
     setCart((prevCart) => {
      let sameProducts = prevCart.filter((item) => item.id === id);

      if (sameProducts.length === 0) {
        return [...prevCart, CartObj];
      }

      let totalQty = sameProducts.reduce((sum, item) => sum + item.qty, 0);
      let isUpdated = false;

      return prevCart.reduce((updatedCart, item) => {
        if (item.id !== id) {
          return [...updatedCart, item];
        }

        if (isUpdated) {
          return updatedCart;
        }

        isUpdated = true;
        return [...updatedCart, { ...item, qty: totalQty + 1 }];
      }, []);
     });
      alert(`Product with id ${id} added to cart!`);
  }
  return (
    <div className="border-1">
      <Link to={`/product/${productData.id}`} className="block">
      <img src={image} alt="" />
      <div className="p-3 flex flex-col gap-3">
        <h3 className="font-bold text-xl">{name}</h3>
        <p>{description}</p>
        </div>    
        <div>
          <b>Rs.{price}</b>
        </div>
        </Link>
        <button className="bg-yellow-500 p-2 hover:cursor-pointer" onClick={AddToCart}>
          Add To Cart
        </button>
      </div>
      
    
  );
}
