import { Download, Star, Trash2 } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const Installation = () => {
    const [installedApps, setInstalledApps] = useState([]);
    const [sortBy, setSortBy] = useState("");

    useEffect(() => {
        const storedList = JSON.parse(localStorage.getItem('applist')) || [];
        setInstalledApps(storedList);
    }, []);


    useEffect(() => {
        if (!sortBy) return;

        let sortedData = [...installedApps];
        if (sortBy === "High To Low") {
            sortedData.sort((a, b) => b.size - a.size);
        } else if (sortBy === "Low To High") {
            sortedData.sort((a, b) => a.size - b.size);
        }
        setInstalledApps(sortedData);
    }, [sortBy]); 

    const handleUninstall = (id) => {
        const remainingApps = installedApps.filter(app => app.id !== id);
        setInstalledApps(remainingApps);
        localStorage.setItem('applist', JSON.stringify(remainingApps));
        toast.success("App Uninstalled Successfully!", {
            theme: "colored"
        });
    };

    return (
        <div className="pb-10">
            <h3 className='text-3xl text-center font-bold mt-5'>Your Installed Apps</h3>
            <p className='text-center text-gray-500 m-2'>Explore All Trending Apps on the Market developed by us</p>
            
            <div className='flex justify-between mx-auto w-[95%] items-center bg-white p-4 rounded-lg shadow-sm mb-5'>
                <div className='flex justify-center items-center'> 
                    <span className='text-2xl pr-2 font-bold text-green-600'> {installedApps.length} </span> 
                    <h2 className='text-2xl font-semibold'> Apps Found </h2>
                </div>
                
               
                <select 
                    onChange={(e) => setSortBy(e.target.value)} 
                    className="select select-bordered"
                    defaultValue="Sort By Size"
                >
                    <option disabled>Sort By Size</option>
                    <option value="High To Low">High To Low (Size)</option>
                    <option value="Low To High">Low To High (Size)</option>
                </select>
            </div>

          
            <div className="space-y-4">
                {installedApps.length > 0 ? (
                    installedApps.map(app => (
                        <div key={app.id} className='w-[95%] mx-auto bg-green-50 hover:bg-green-100 transition-colors flex justify-between p-4 items-center rounded-xl border border-green-200'>
                            <div className='flex gap-4 items-center'>
                                <div className="imgDiv">
                                    <img className='h-16 w-16 object-cover rounded-lg' src={app.image} alt={app.title}/>
                                </div>
                                <div className="titleDiv">
                                    <h1 className='text-xl font-bold'>{app.title}</h1>
                                    <div className='flex gap-4 mt-1 text-sm text-gray-600'>
                                        <p className='flex items-center gap-1'><Download size={16} /> {app.downloads}</p>
                                        <p className='flex items-center gap-1'><Star size={16} className="text-orange-400 fill-orange-400" /> {app.ratingAvg}</p>
                                        <p className='font-bold text-green-700'>{app.size} MB</p>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => handleUninstall(app.id)} className='btn btn-error btn-outline btn-sm sm:btn-md'>
                                <Trash2 size={18} className="mr-1" /> UnInstall
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 italic text-gray-400">List is empty</div>
                )}
            </div>
        </div>
    );
};

export default Installation;