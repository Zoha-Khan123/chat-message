import React, { useState, useEffect } from "react";
import { Search, Paperclip, Smile, Send } from "lucide-react";
import { FaCircleUser } from "react-icons/fa6";
import { useDecodedUser } from "../../hooks/useDecodedUser";
import { toast } from "react-toastify";
import { getReq, postReq } from "../../api/axios";
import ChatTopBar from "../../components/ChatTopBar";
import { socket } from "../../api/socket";
import { useCookies } from "react-cookie";

const Dashboard = () => {
  const [userData, setUserData] = useState([]);
  const [messages, setMessages] = useState("");
  const [chat, setChat] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [status,setStatus] = useState([])
  console.log("selected", selectedUser);
  const [cookies] = useCookies(["user"]);
  const token = cookies.user
  console.log('token',token);
  
  const decoded = useDecodedUser();
  const senderId = decoded.id;
  const receiverId = selectedUser?._id;
  const newChatId = senderId < receiverId ? senderId + receiverId : receiverId + senderId;

  // Fetch All Users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await getReq(`/user`, {
          headers: { "Content-Type": "application/json" },
        });
        setUserData(res.data.allUsers);
      } catch (error) {
        toast.error(error.message);
      }
    };
    fetchUsers();
  }, []);

  // Socket 
  useEffect(() => {
    socket.on("receive_message", (msg) => {
      setChat((prev) => [...prev, msg]);
    });
    return () => socket.off("receive_message");
  }, [selectedUser]);


  // Send Message
  const handleSendMessage = async () => {
    try {
      const body = {
        message: messages,
        senderId: decoded.id,
        receiverId: selectedUser._id,
        chatId: newChatId,
      };
      const res = await postReq(`/chat`, body, {
        headers: { "Content-Type": "application/json" },
      });

      if (res) {
        socket.emit("send_message", res.data.messages);
        setMessages("");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Fetch Messages With Chatid
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await getReq(`/chat/${newChatId}`, {
          headers: { "Content-Type": "application/json" },
        });
        setChat(res.data.showMessages);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchMessages();
  }, [selectedUser, messages]);





// useEffect(() => {
//   getReq(`/chat/${senderId}/status` , {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,   // yahan token bhejna hai
//       },
//         })
//     .then(res => {
//       setStatus(prev => ({
//         ...prev,
//         [senderId]: { online: res.data.online, lastSeen: res.data.lastSeen }
//       }));
//     });
// }, [senderId]);








  // Status Check
 useEffect(() => {
  getReq(`/chat/${senderId}/status` , {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,   // yahan token bhejna hai
      },
        })
    .then(res => {
      console.log("response",res);
      
      setStatus(prev => ({
        ...prev,
        [senderId]: { online: res.data.online, lastSeen: res.data.lastSeen }
      }));
    });

  socket.on('user:online', ({ userId }) => {
    setStatus(prev => ({ ...prev, [userId]: { online: true } }));
  });

  socket.on('user:offline', ({ userId }) => {
    setStatus(prev => ({
      ...prev,
      [userId]: { online: false, lastSeen: new Date() }
    }));
  });

  return () => {
    socket.off('user:online');
    socket.off('user:offline');
  };
}, []);

console.log("status",status);

  return (
    <div className="w-full h-screen flex flex-col">
      <ChatTopBar
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left Side  */}
        <div
          className={`w-full sm:w-[35%] h-full overflow-y-auto border-r-2 border-light-gray 
          ${selectedUser ? "hidden sm:block" : "block"}`}
        >
          {/* Search and Add */}
          <div className="flex justify-between gap-2 p-4">
            <div className="flex justify-center items-center py-2 w-full gap-2 border rounded-md border-light-gray pl-2">
              <Search className="text-dark-gray w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                className="border-none outline-none bg-transparent w-full"
              />
            </div>
            <button className="bg-yellow text-white px-3 rounded-sm">
              Add
            </button>
          </div>
          <div className="bg-light-gray w-full h-[1px]"></div>

          {/* Users List */}
          {userData?.map((user,index) => (
            <div
              key={index}
              onClick={() => setSelectedUser({...user , isshowTopbar : false})}
              className="cursor-pointer hover:bg-gray-100 transition"
            >
              <div className="flex justify-between items-center p-4 gap-4">
                <div className="flex gap-4 items-center">
                  {user.imageUrl ? (
                    <img
                      src={user.imageUrl}
                      alt="Image"
                      className="w-14 h-14 rounded-full object-cover border-yellow"
                    />
                  ) : (
                    <FaCircleUser className="w-12 h-12 text-yellow" />
                  )}
                  <div>
                    <h1 className="font-medium">
                      {user.name.charAt(0).toUpperCase() +
                        user.name.slice(1).toLowerCase()}
                    </h1>
                    <p className="text-dark-gray w-[100%] h-[20px] overflow-hidden text-sm">
                      {user.message}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-right">
                  <p>{user.time}</p>
                  <p className="bg-yellow text-center rounded-full text-[10px] p-1 text-white">
                    {user.unreadMessages}
                  </p>
                </div>
              </div>
              <div className="bg-light-gray w-full h-[1px]"></div>
            </div>
          ))}
        </div>

        {/* Right Side - Chat Area */}
        <div
          className={`flex-1 w-full sm:w-[65%] h-full flex flex-col ${
            selectedUser ? "block" : "hidden"
          } sm:flex`}
        >
          {/* Chat messages area */}
          <div className="flex-1 overflow-y-auto p-4">
            {selectedUser ? (
              chat.length > 0 ? (
                <div className="w-full flex flex-col space-y-10">
                  {chat.map((mess) => (
                    <div
                      key={mess._id}
                      className={`flex flex-col space-y-2 ${
                        mess.senderId == senderId ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[60%] px-4 py-2 rounded-lg break-words whitespace-pre-wrap ${
                          mess.senderId == senderId
                            ? "bg-green text-white"
                            : "bg-light-gray text-dark-gray"
                        }`}
                      >
                        <p>{mess.message}</p>
                      </div>
                      <p className="text-sm text-dark-gray">
                        {new Date(mess.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-dark-gray flex justify-center items-center h-full">
                  No messages yet — start the conversation!
                </p>
              )
            ) : (
              <p className="text-dark-gray flex justify-center items-center h-full">
                Please select a chat to view messages.
              </p>
            )}
          </div>

          {/* Input box */}

          {selectedUser && (
            <>
              <div className="flex items-center gap-4 px-4 py-4 border-t-2 border-light-gray text-dark-gray">
                <Smile />
                <Paperclip />
                <div className="w-full flex justify-between items-center">
                  <input
                    type="text"
                    value={messages}
                    className="w-full border-none outline-none px-2"
                    placeholder="Type a message"
                    onChange={(e) => {
                      setMessages(e.target.value);
                    }}
                  />
                  <Send onClick={handleSendMessage} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
