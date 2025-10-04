import React from 'react';
import { UserProps } from '@/interfaces';

const UserCard: React.FC<UserProps> = ({ 
  id, 
  name, 
  username, 
  email, 
  address, 
  phone, 
  website, 
  company 
}) => {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{name}</h2>
        <p className="text-gray-600 text-sm">@{username}</p>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center">
          <span className="font-medium text-gray-700">Email:</span>
          <span className="ml-2 text-gray-600">{email}</span>
        </div>
        
        <div className="flex items-center">
          <span className="font-medium text-gray-700">Phone:</span>
          <span className="ml-2 text-gray-600">{phone}</span>
        </div>
        
        <div className="flex items-center">
          <span className="font-medium text-gray-700">Website:</span>
          <span className="ml-2 text-blue-600 hover:underline">{website}</span>
        </div>
        
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-2">Address</h3>
          <p className="text-sm text-gray-600">
            {address.street}, {address.suite}<br />
            {address.city}, {address.zipcode}
          </p>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-2">Company</h3>
          <p className="text-sm text-gray-600">
            <span className="font-medium">{company.name}</span><br />
            {company.catchPhrase}
          </p>
        </div>
      </div>
      
      <div className="mt-4 flex justify-between text-xs text-gray-500">
        <span>User ID: {id}</span>
        <span>Location: {address.geo.lat}, {address.geo.lng}</span>
      </div>
    </div>
  );
};

export default UserCard;
