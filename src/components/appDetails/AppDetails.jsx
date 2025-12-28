import React, { useState, useEffect } from 'react';

import { useParams } from 'react-router';
import useApps from '../customHooks/useApps';
import { Download, MessageSquare, Star } from 'lucide-react';
import RatingChart from '../ratingCharts/RatingCharts';
import AppNotFound from '../appNotFound/AppNotFound';
import { toast } from 'react-toastify';

const AppDetails = () => {


    const { id } = useParams();
    console.log(id)

    const app = useApps();
    const data = app?.apps?.data;
    const [isDisabled, setIsDisabled] = useState(false);
    // const {title, companyName, description, downloads, image, ratingAvg, ratings, reviews, size} = data;

    if (!data) {
        return <div className="text-center mt-10"><span className="loading loading-spinner loading-lg"></span></div>;
    }

    const myApp = data.find(p => String(p.id) === id);

    if (!myApp) {
        return (
            <AppNotFound></AppNotFound>
        )
    }

    const acheKi = () => {
        const existingList = JSON.parse(localStorage.getItem('applist'))
        if (existingList) {
            const isDuplicate = existingList.some(p => p.id === myApp.id)
            return isDuplicate;
        }
    }

const handleAddToAppList = () => {
    const existingList = JSON.parse(localStorage.getItem('applist')) || [];
    
    const isDuplicate = existingList.some(p => p.id === myApp.id);

    if (isDuplicate) {
       
        toast.info("App is already installed!", { theme: "colored" });
        setIsDisabled(true);
    } else {
        const updatedList = [...existingList, myApp];
        
        localStorage.setItem('applist', JSON.stringify(updatedList));
        
        setIsDisabled(true);
        toast.success("App Installed Successfully!", { theme: "colored" });
    }
};

    return (
        <div className="container mx-auto p-6">
            <div className="card lg:card-side bg-base-100 shadow-xl border border-gray-100">
                <figure className="lg:w-1/3">
                    <img src={myApp.image} alt={myApp.title} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body lg:w-2/3">
                    <h2 className="card-title text-3xl">{myApp.title}</h2>
                    <p className="text-gray-500 font-semibold border-b">Developed By : {myApp.companyName}</p>
                    <div className="md:flex shadow ">
                        <div className="stat place-items-center">
                            <Download></Download>
                            <div className="stat-title text-2xl font-semibold">Rating</div>
                            <div className="stat-value">{myApp.ratingAvg}</div>
                        </div>
                        <div className="stat place-items-center">
                            <Star></Star>
                            <div className="stat-title text-2xl font-semibold">Size</div>
                            <div className="stat-value">{myApp.size} MB</div>
                        </div>
                        <div className="stat place-items-center">
                            <MessageSquare></MessageSquare>
                            <div className="stat-title text-2xl font-semibold">Reviews</div>
                            <div className="stat-value">{myApp.reviews}</div>
                        </div>
                    </div>

                    <button
                        onClick={handleAddToAppList}
                        disabled={isDisabled}
                        className={`btn btn-success mt-4 w-2/5 text-white 
                        ${isDisabled ? 'opacity-50 cursor-not-allowed bg-green-300 text-white text-2xl' : ''}
                        ${acheKi() ? "opacity-50 cursor-not-allowed bg-green-300 text-white text-2xl" : ''}`}>
                        {isDisabled ? 'Installed' : `Install Now (${myApp.size} MB)`}
                    </button>

                </div>
            </div>
            <RatingChart ratings={myApp.ratings}></RatingChart>
            <div className='description '>
                <h3 className='font-bold text-lg'>Description</h3>
                <p>{myApp.description}</p>
            </div>
        </div>
    );
};

export default AppDetails;