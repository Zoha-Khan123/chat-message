import React, { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { getReq, putReq } from "../../api/axios";
import { useDecodedUser } from "../../hooks/useDecodedUser";
import { FaCircleUser, FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [userData, setUserData] = useState({});
  const decoded = useDecodedUser();
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [previewImage, setPreviewImage] = useState(null);

  // Get Request
  useEffect(() => {
    if (!decoded?.id) return;

    const fetchUsers = async () => {
      try {
        const res = await getReq(`/user/${decoded.id}`);
        setUserData(res.data.user);
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchUsers();
  }, [decoded?.id]);

  // Put Request
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", userData.name || "");
      formData.append("email", userData.email || "");
      formData.append("phone", userData.phone || "");
      formData.append("about", userData.about || "");

      if (userData.photo) {
        formData.append("photo", userData.photo); // must match req.files.photo
      }

      const res = await putReq(`/user/${decoded.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message);
      setUserData(res.data.updateUser || res.data.existingUser);
      setPreviewImage(null); //preview reset
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Handle inputs changes
  const handleChange = (e) => {
    setUserData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle Image Changes
  const handleDPChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Preview ke liye temporary URL
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
      // Actual Image store here
      setUserData((prev) => ({ ...prev, photo: file }));
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4">
      {/* Back to Dashboard Button */}
      <div className="w-full max-w-4xl flex justify-start mb-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-yellow border cursor-pointer border-yellow px-4 py-1 rounded hover:bg-yellow hover:text-white transition"
        >
          <FaArrowLeft />
        </button>
      </div>

      {/* Profile Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white rounded border-2 border-yellow shadow p-6 md:p-10 space-y-8"
      >
        <h2 className="text-3xl text-yellow font-semibold">Account Setting</h2>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Left Side - Profile Image */}
          <div className="flex flex-col items-center gap-4 w-full md:w-1/3">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-full border-4 border-yellow"
              />
            ) : userData.imageUrl ? (
              <img
                src={userData.imageUrl}
                alt=""
                className="w-40 h-40 object-cover rounded-full border-4 border-yellow"
              />
            ) : (
              <FaCircleUser className="w-40 h-40 text-yellow rounded-full bg-light-gray p-2" />
            )}

            <input
              type="file"
              name="photo"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleDPChange}
            />

            <button
              type="button"
              onClick={handleClick}
              className="bg-white text-yellow border border-yellow px-6 py-2 rounded shadow cursor-pointer"
            >
              Change
            </button>
          </div>

          {/* Right Side - Form Fields */}
          <div className="w-full md:w-2/3 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <label className="sm:w-24 w-full text-dark-gray">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={userData.name || ""}
                onChange={handleChange}
                className="flex-1 sm:w-full p-2 rounded bg-light-gray outline-none transition-all duration-300 border border-transparent focus:ring-2 focus:ring-yellow"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <label className="sm:w-24 w-full text-dark-gray">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={userData.email || ""}
                onChange={handleChange}
                className="flex-1 sm:w-full p-2 rounded bg-light-gray outline-none transition-all duration-300 border border-transparent focus:ring-2 focus:ring-yellow"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <label className="sm:w-24 w-full text-dark-gray">Phone</label>
              <input
                type="tel"
                pattern="^\+92\d{10}$"
                name="phone"
                placeholder="+92XXXXXXXXXX"
                value={userData.phone || ""}
                onChange={handleChange}
                className="flex-1 sm:w-full p-2 rounded bg-light-gray outline-none transition-all duration-300 border border-transparent focus:ring-2 focus:ring-yellow"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <label className="sm:w-24 w-full text-dark-gray">About</label>
              <textarea
                name="about"
                placeholder="Write about yourself..."
                value={userData.about || ""}
                onChange={handleChange}
                className="flex-1 sm:w-full p-2 rounded bg-light-gray outline-none transition-all duration-300 border border-transparent focus:ring-2 focus:ring-yellow"
              />
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-yellow cursor-pointer text-white px-6 py-2 rounded shadow hover:bg-yellow/90 transition-all duration-300"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Profile;
