import React from "react";

const Loader = ({ text = "Loading..." }) => {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-white">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-blue-700 font-semibold text-lg">{text}</p>
        </div>
    );
};

export default Loader;
