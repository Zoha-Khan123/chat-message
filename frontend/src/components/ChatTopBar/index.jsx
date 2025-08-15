import React, { useState } from "react";
import Logout from "../../components/Logout";
import { useDecodedUser } from "../../hooks/useDecodedUser";
import { Link } from "react-router-dom";
import { FaCircleUser, FaArrowLeft } from "react-icons/fa6";

const ChatTopBar = ({ selectedUser, setSelectedUser }) => {
  const decoded = useDecodedUser();
  
  const firstLetter = decoded?.name?.[0]?.toUpperCase() || "U";
  const [showDropdown, setShowDropdown] = useState(false);
  const handleBack = () => setSelectedUser(null); //  for mobile back button
  return (
    <div className="flex border-b-2 border-light-gray">
      <div className={`flex items-center justify-between w-full sm:w-[35%] border-r-2 border-light-gray py-2 px-4 `}>
        <h1 className="text-yellow text-3xl font-bold">CHATS</h1>
        <div>
          {/* Avatar with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="rounded-full flex justify-center items-center font-bold text-xl w-12 h-12 text-white bg-yellow cursor-pointer"
            >
              {decoded.imageUrl ? (
                <img src={decoded.imageUrl} alt="" />
              ) : (
                { firstLetter }
              )}
            </button>

            {showDropdown && (
              <div className="absolute right-8 w-[200px] h-[150px] p-4 flex flex-col justify-center items-center bg-yellow space-y-2 rounded shadow z-50 text-center">
                <button className="bg-white w-full py-2 rounded-sm transition hover:scale-105 cursor-pointer text-dark-gray">
                  <Link to="/profile">Show Profile</Link>
                </button>
                <div className="bg-white w-full py-2 rounded-sm transition hover:scale-105 cursor-pointer text-dark-gray">
                  <Logout />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedUser && (
        <div
          className={`flex items-center gap-4 p-2 transition-all duration-300 ease-in-out opacity-0 scale-95 ${
            selectedUser ? "flex opacity-100 scale-100" : "hidden"
          }  sm:flex `}
        >
          {/* Back button for mobile */}
          <button
            className="flex text-yellow font-extrabold text-2xl rounded cursor-pointer sm:hidden"
            onClick={handleBack}
          >
            <FaArrowLeft />
          </button>
          {selectedUser.imageUrl ? (
            <img
              src={selectedUser.imageUrl}
              alt=""
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <FaCircleUser className="w-12 h-12 text-yellow" />
          )}
          <p className="font-extrabold text-2xl text-yellow">
            {selectedUser?.name
              ? selectedUser.name.charAt(0).toUpperCase() +
                selectedUser.name.slice(1).toLowerCase()
              : ""}
          </p>
        </div>
      )}
    </div>
  );
};

export default ChatTopBar;
