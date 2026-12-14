import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { product as localProducts } from '../../../data/productdata'
import axios from 'axios'
import Error from './Error'

export default function ProductDetails() {
  const { id } = useParams()
  const [productData, setProductData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const idNum = Number(id)

    // First try the local static product list
    const foundLocal = localProducts.find((p) => p.id === idNum)
    if (foundLocal) {
      setProductData(foundLocal)
      setLoading(false)
      return () => (cancelled = true)
    }

    // If not found locally, fetch products from API and try to find the id
    const fetchFromApi = async () => {
      try {
        const res = await axios.get('https://wscubetech.co/ecommerce-api/products.php')
        const apiData = res.data?.data ?? res.data
        if (Array.isArray(apiData)) {
          const found = apiData.find((p) => Number(p.id) === idNum)
          if (!cancelled) setProductData(found ?? null)
        } else {
          if (!cancelled) setProductData(null)
        }
      } catch (err) {
        console.error('Failed to fetch product by id:', err)
        if (!cancelled) setProductData(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchFromApi()
    return () => (cancelled = true)
  }, [id])

  if (loading) return <div className="p-8">Loading...</div>
  if (!productData) return <Error />

  const title = productData.title ?? productData.name
  const thumbnail = productData.thumbnail ?? productData.image
  const price = productData.price
  const description = productData.description

  return (
    <div>
      <h1 className="font-bold text-center py-10 text-3xl">{title}</h1>

      <div className="max-w-[1320px] grid grid-cols-[40%_auto] gap-10 mx-auto">
        <figure className="border-1">
          {thumbnail && <img className="w-full" src={thumbnail} alt={title} />}
        </figure>

        <article>
          <h2 className="font-bold mb-4 text-2xl">{title}</h2>
          <h3>${Number(price).toFixed(2)}</h3>
          <p>{description}</p>
        </article>
      </div>
    </div>
  )
}
