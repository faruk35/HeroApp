import React, { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router';
import AppCard from '../appCard/AppCard';

const AllApps = () => {
    const data = useLoaderData();

    const [searchText, setSearchText] = useState("");
    const [displayApps, setDisplayApps] = useState(data);

    useEffect(() => {
        const filtered = data.filter(app => 
            app.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setDisplayApps(filtered);
    }, [searchText, data]);

    return (
        <div className="pb-10">
            <h2 className='text-3xl text-center font-bold mt-6'>Our All Applications</h2>
            <p className='text-center mt-3 text-gray-500'>Explore All Apps on the Market developed by us. We code for Millions</p>
            
            <div className='flex flex-col md:flex-row justify-between items-center max-w-[95%] mx-auto mt-5 gap-4'>
                
                <p className='font-bold text-2xl'>
                    <span className="text-[#632EE3]">({displayApps.length})</span> Apps Found
                </p>

                {/* ৪. সার্চ ইনপুট ফিল্ড */}
                <input
                    type="search"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search by title..."
                    className="w-full md:w-80 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#632EE3] focus:border-transparent transition-all duration-300 shadow-sm"
                />
            </div>

            {/* ৫. ফিল্টার করা ডাটা ম্যাপ করা */}
            {displayApps.length > 0 ? (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[95%] mx-auto mt-7 place-items-center'>
                    {displayApps.map(app => (
                        <AppCard app={app} key={app.id}></AppCard>
                    ))}
                </div>
            ) : (
                <div className="text-center mt-20">
                    <h3 className="text-2xl text-gray-400 font-semibold italic">No apps matching your search: "{searchText}"</h3>
                </div>
            )}
        </div>
    );
};

export default AllApps;