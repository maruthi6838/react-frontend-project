import React from 'react'
import maxzen1 from '../../Assests/amazonpay.svg'
import maxzen2 from '../../Assests/american-express.svg'
import maxzen3 from '../../Assests/mastercard.svg'
import maxzen4 from '../../Assests/paypal.svg'
import maxzen5 from '../../Assests/visa.svg'
import appstore from '../../Assests/appstore-btn.svg'
import playstore from '../../Assests/googleplay-btn.svg'
import { CiFacebook } from "react-icons/ci";
import { FaSquareXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io";

const Footer = () => {
    const Data=[
        {
            id:1,
            icon:<CiFacebook size={20}/>
        },
        {
            id:2,
            icon:<FaSquareXTwitter size={20} />
        },
        {
            id:3,
            icon:<IoLogoInstagram size={20} />
        }
    ]
    return (
        <div className='bg-slate-200 text-center px-10 py-10'>
            <div className='grid grid-cols-5 font-inter gap-4'>
                <div className=''>
                    <div className='font-bold'>Categories</div>

                    <div className='text-sm space-y-1 text-gray-700'>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                        <div>Vegetables & Fruits</div>
                    </div>

                </div>
                <div>
                    <div className='font-bold'>Get to know us</div>
                    <div>Company</div>
                    <div>Company</div>
                    <div>Company</div>
                    <div>Company</div>
                    <div>Company</div>
                </div>
                <div>
                    <div className='font-bold'>For Consumers</div>
                    <div>Payments</div>
                    <div>Payments</div>
                    <div>Payments</div>
                    <div>Payments</div>
                    <div>Payments</div>
                </div>
                <div>
                    <div className='font-bold'>Become a Shopper</div>
                    <div>Shopper Opportunities</div>
                    <div>Shopper Opportunities</div>
                    <div>Shopper Opportunities</div>
                    <div>Shopper Opportunities</div>
                    <div>Shopper Opportunities</div>
                </div>
                <div>
                    <div className='font-bold'>Freshcart programs</div>
                    <div>Gift Cards</div>
                    <div>Gift Cards</div>
                    <div>Gift Cards</div>
                    <div>Gift Cards</div>
                    <div>Gift Cards</div>
                </div>
            </div>

            <div className='flex flex-row justify-between w-full border-t border-b border-gray-300 items-center '>
                <div className='flex flex-row items-center text-center gap-4'>
                    <div className=''>Payment Partners</div>
                    <img className='w-10 h-10' src={maxzen1} alt="amazonpay" />
                    <img className='w-10 h-10' src={maxzen2} alt="american-express" />
                    <img className='w-10 h-10' src={maxzen3} alt="mastercard" />
                    <img className='w-10 h-10' src={maxzen4} alt="paypal" />
                    <img className='w-10 h-10' src={maxzen5} alt="visa" />
                </div>
                <div className='flex flex-row gap-4 items-center '>
                    <div>Get deliveries with FreshCart</div>
                    <img className='w-32 h-28' src={appstore} alt="appstore" />
                    <img className='w-32 h-28' src={playstore} alt="playstore" />
                </div>
            </div>
            <div className='flex flex-row justify-between items-center mt-10 text-sm text-gray-700'>
                <div>© 2026 FreshCart TailwindCSS eCommerce HTML Template. Powered by Codescandy ~ Distributed by ThemeWagon .</div>
                <div className='flex flex-row items-center text-center gap-4'>
                    <div>Follow us on</div>
                    {Data.map((datastore)=>(
                    <div className='flex items-center justify-center w-8 h-8 card shadow-lg rounded hover:bg-white '>
                            <div key={datastore.id}>{datastore.icon}</div>
                    </div>
                     ))}
                </div>
            </div>
        </div>
    )
}

export default Footer
