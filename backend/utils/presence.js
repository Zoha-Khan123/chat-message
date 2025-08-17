
const presence = {
  onlineUsers: {},

  addUser(userId, socketId) {
    this.onlineUsers[userId] = socketId;
  },

  removeUser(socketId) {
    for (const [uid, sid] of Object.entries(this.onlineUsers)) {
      if (sid === socketId) {
        delete this.onlineUsers[uid];
        return uid;
      }
    }
  },

  isOnline(userId) {
    return !!this.onlineUsers[userId];
  }
};






export default presence;