import React, {useEffect, useState} from 'react'
import { useProduct } from '../hook/useProduct'
import { useSelector } from 'react-redux'

const Home = () => {

    const { handleBuyerProducts } = useProduct()

    const product = useSelector((state) => state.product?.buyerProducts)
    const[loading, setLoading] = useState(true)
    console.log(product)

    useEffect(() => {

        const fetchProducts = async() => {
            try{
                await handleBuyerProducts()
            }
            catch(err){
                console.log(err.message)

            }
            finally{
                setLoading(false)
            }
        }

        fetchProducts()

    }, [])

  return (
     <div>
     {loading && (<p className="py-10 text-center text-zinc-400"> Loading products...</p>)}

   
      {!loading && <h1>Home Page..</h1>}
    </div>
  )

}

export default Home
