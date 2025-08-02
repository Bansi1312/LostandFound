import React from 'react';

function RecentItem() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Recently Lost &amp; Found
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
          Check out the most recent items reported by students
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3 sm:grid-cols-2">
        {/* You can map over recent items here later */}
        <div className="bg-white p-6 shadow-md rounded-lg">
          <h3 className="text-lg font-semibold">Lost Wallet</h3>
          <p className="text-sm text-gray-500">Found near Library</p>
        </div>

        <div className="bg-white p-6 shadow-md rounded-lg">
          <h3 className="text-lg font-semibold">Found ID Card</h3>
          <p className="text-sm text-gray-500">Reported at Admin Block</p>
        </div>

        <div className="bg-white p-6 shadow-md rounded-lg">
          <h3 className="text-lg font-semibold">Lost Earbuds</h3>
          <p className="text-sm text-gray-500">Near Canteen Area</p>
        </div>
      </div>
    </div>
  );
}

export default RecentItem;
