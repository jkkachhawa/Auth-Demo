import {createContext, useContext, useState, useEffect} from "react";

const AuthContext = createContext();

export const useAuth = ()=>useContext(AuthContext);

export function AuthProvider({children}){
    const [user, setUser] = useState(null);

    useEffect(()=>{
        const token = localStorage.getItem("token");
        if(token) setUser({token});
    },[]);

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    const login = (data) => {
        console.log("data",data)
        localStorage.setItem("token",data.token);
        setUser(user);
    };

    return(
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};