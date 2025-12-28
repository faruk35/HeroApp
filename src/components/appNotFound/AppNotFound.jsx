import React from 'react';
import { NavLink } from 'react-router';

const AppNotFound = () => {
    return (
        <div>
            <div className='flex justify-center'>
                <div><img className='h-75' src='/appNotFound.png' alt="" /></div>
            </div>
            <h1 className='font-bold text-4xl text-center'>OPPS! APP HAS NOT BEEN FOUND</h1>
            <p className='text-center font-semibold text-gray-500'>The App you are requesting is not found on our system.  please try another apps</p>
            <div className='flex justify-center my-5'>
                <button className='btn btn-primary px-15'> <NavLink to="/">Go Back</NavLink></button>
            </div>
        </div>
    );
};

export default AppNotFound;