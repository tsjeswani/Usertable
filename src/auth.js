let isAuthenticated = false;

export const login = (username, password) => {
    if (username && password) {
        isAuthenticated = true;
        return true;
    }
    return false;
};

export const logout = () => {
    isAuthenticated = false;
};

export const isLoggedIn = () => isAuthenticated;
