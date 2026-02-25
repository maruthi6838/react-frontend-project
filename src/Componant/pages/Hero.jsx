import React from 'react'
import image from '../../Assests/slider-2.jpg'
import image1 from '../../Assests/category-tea-coffee-drinks.jpg'
import image2 from '../../Assests/category-atta-rice-dal.jpg'
import image3 from '../../Assests/category-baby-care.jpg'
import image4 from '../../Assests/category-chicken-meat-fish.jpg'
import image5 from '../../Assests/category-cleaning-essentials.jpg'
import image6 from '../../Assests/category-pet-care.jpg'
import image7 from '../../Assests/grocery-banner.png'
import image8 from '../../Assests/grocery-banner-2.jpg'





const Hero = () => {
    const Image = [
        {
            id: 1,
            image: image1
        },
        {
            id: 2,
            image: image2
        },
        {
            id: 3,
            image: image3
        },
        {
            id: 4,
            image: image4
        },
        {
            id: 5,
            image: image5
        },
        {
            id: 6,
            image: image6
        }
    ]
    return (
        <div>
            <div className='w-[75%] bg-green-100 mx-auto rounded-md shadow-lg px-10 py-20 space-y-10' style={{ height: "450px", backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className='bg-yellow-400 w-fit rounded-md  px-2'>Free shipping - orders over $100</div>
                <div className='text-2xl font-extrabold  '>Free Shipping on orders over <span className='font-bold text-green-500'>$100</span></div>
                <div style={{ width: "360px" }}>Free Shipping to First-Time Customers Only, After promotions and discounts are applied.</div>
                <div className='items-center'>
                    <button className='bg-cyan-900 text-white p-2 rounded-md '>Shop Now </button>
                </div>
            </div>
            {/* {

                <div className='px-14 py-10'>
                    <div >
                        <h1 className='text-3xl font-bold  mt-5 '>Featured Categories</h1>
                    </div>
                    <div className='card flex justify-center items-center shadow-lg w-40 h-40 bg-white '>
                        {Image.map((item) => (
                            <img key={item.id} src={item.image} alt="Hero" />
                        ))}
                        <img src={image2} alt="Hero" />
                        <img src={image3} alt="Hero" />
                        <img src={image4} alt="Hero" />
                        <img src={image5} alt="Hero" />
                        <img src={image6} alt="Hero" />
                    </div>
                </div>} */}
            <div className='flex flex-row justify-between gap-10 px-10 py-10'>
                <div className='w-[50%] bg-green-100 mx-auto rounded-md shadow-lg px-10 py-20 space-y-10 ' style={{ backgroundImage: `url(${image7})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                    <div className='text-2xl font-bold'>Fruits & Vegetables</div>
                    <div>Get Upto 30% Off</div>
                    <div>
                        <button className='bg-cyan-900 text-white p-2 rounded-md '>Shop Now </button>
                    </div>
                </div>
                <div className='w-[50%] bg-green-100 mx-auto rounded-md shadow-lg px-10 py-24 space-y-10' style={{ backgroundImage: `url(${image8})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                    <div className='text-2xl font-bold'>Freshly Baked Buns</div>
                    <div>Get Upto 25% Off</div>
                    <div>
                        <button className='bg-cyan-900 text-white p-2 rounded-md '>Shop Now </button>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Hero
