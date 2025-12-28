import React from 'react';
import { Link, NavLink, useLoaderData } from 'react-router';
import AppCard from '../appCard/AppCard';

const Home = () => {
    const data = useLoaderData();
    const featuredApps = data.slice(0, 8)
    return (
        <div>
            <div className="banner">
                <h1 className='text-center text-5xl font-bold mt-7'>We build <br /> <span className='text-[#632EE3]'> Productive</span> Apps</h1>
                <p className='text-center mt-5 text-gray-500 font-semibold'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className="buttons flex justify-center gap-4 mt-5">
                    <div className="btn1 btn btn-outline"> <img src="googlePlayStore.png" alt="" /> 
                        <NavLink to='https://play.google.com/store/games?hl=en'>Google Play Store</NavLink>
                    </div>
                    <div className="btn2 btn btn-outline"> <img src="eilogornamnei.png" alt="" />
                        <NavLink to='https://www.apple.com/app-store/'>App Store</NavLink>
                    </div>
                </div>
                <div className='mt-10 flex justify-center'>
                    <img src="hero.png" alt="" />
                </div>
            </div>
            <div className="trusted-section bg-[#632EE3] text-white ">
                <h1 className='text-2xl text-center pt-5'>Trusted By Millions, Build For you </h1>
                <div className="md:flex justify-center items-center gap-9 mt-7 pb-9 text-center">
                    <div>
                        <p>Total Downloads</p>
                        <p className='text-4xl text-white font-bold'>29.6M </p>
                        <p>21% more than the last month</p>
                    </div>
                    <div className='md:mt-0 mt-5'>
                        <p>Total Revies</p>
                        <p className='text-4xl text-white font-bold'>906K </p>
                        <p>48% more than the last month</p>
                    </div>
                    <div className='md:mt-0 mt-5'>
                        <p>Active Apps</p>
                        <p className='text-4xl text-white font-bold'>132+ </p>
                        <p>31 More will launch</p>
                    </div>
                </div>
            </div>
            <div className="trending-apps">
                <h2 className='text-center text-4xl font-semibold mt-4'>Trending Apps</h2>
                <p className='text-center py-3 text-[18px] text-gray-500 font-semibold'>Explore All Trending Apps on the Market developed by us</p>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mx-auto place-items-center mt-7'>
                    {
                        featuredApps.map(app => (
                            <AppCard app={app} key={app.id}></AppCard>
                        ))
                    }
                </div>
            </div>
            <div className='flex justify-center my-7'>
                <Link to='/apps' className='btn btn-outline bg-[#632EE3] text-white text-2xl rounded'>Show All</Link>
            </div>
        </div>
    );
};

export default Home;