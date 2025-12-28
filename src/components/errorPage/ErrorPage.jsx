import React from 'react';
import { NavLink } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <div className='flex justify-center'>
                <div><img className='h-75' src='/errorPage.png' alt="" /></div>
            </div>
            <h1 className='font-bold text-4xl text-center'>OPPS! PAGE NOT FOUND</h1>
            <p className='text-center font-semibold text-gray-500'>The page you are looking for is not available.</p>
            <div className='flex justify-center my-5'>
                <button className='btn btn-primary px-15'> <NavLink to='/'>Go Back</NavLink></button>
            </div>
        </div>
    );
};

export default ErrorPage;