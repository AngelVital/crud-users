let users = [];
let nextId = 1;

module.exports = {
    getUsers: () => users,
    getUserById: (id) => users.find(u => u.id === parseInt(id)),
    addUser: (name, email) => {
        const newUser = { id: nextId++, name, email };
        users.push(newUser);
        return newUser;
    },
    updateUser: (id, name, email) => {
        const user = users.find(u => u.id === parseInt(id));
        if (user) {
            if (name) user.name = name;
            if (email) user.email = email;
            return user;
        }
        return null;
    },
    deleteUser: (id) => {
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            return users.splice(index, 1)[0];
        }
        return null;
    }
};
