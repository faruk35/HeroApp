import { Download, Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const AppCard = ({ app }) => {
    const {title, image, downloads, ratingAvg, id} = app
    return (
        <div className="card bg-base-100 w-75 shadow-sm">
            <Link to={`/apps/${id}`}>
                <figure className="w-full h-48 bg-gray-200">
                    <img className="w-full h-full object-cover" src={image} alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title"> {title} </h2>
                    <div className="card-actions justify-between">
                        <div className="badge badge-outline"> <Download></Download> {downloads}</div>
                        <div className="badge badge-outline"> <Star></Star> {ratingAvg}</div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default AppCard;