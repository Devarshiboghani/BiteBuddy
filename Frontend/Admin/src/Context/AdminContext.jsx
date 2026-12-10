import { useState, useEffect } from "react";
import axios from 'axios'
import { createContext } from "react";
import { useNavigate } from 'react-router-dom';
export const AdminContext = createContext()
const AdminContextProvider = ({ children }) => {
    const [isLogin, setIsLogin] = useState(false)
    const backend_url = (
        import.meta.env.VITE_BACKEND_URL ||
        import.meta.env.VITE_BACKED_URL ||
        "http://localhost:4000"
    ).replace(/\/+$/, "")
    const navigate = useNavigate()
    const [adminData, setAdminData] = useState({})
    const [showSidebar, setShowSidebar] = useState(false)
    const getAdminInfo = async () => {
        try {
            const response = await axios.get(`${backend_url}/api/user/adminuser`, { withCredentials: true })
            if (response.data.success) {
                setAdminData(response.data.data)
            }
        } catch (error) {
            if (!error.response) {
                console.error(`Backend server unreachable at ${backend_url}:`, error.message)
            } else if (error.response.status !== 401) {
                console.error("Failed to fetch admin info:", error.response.data?.message || error.message)
            }
        }
    }
    const checkAuth = async () => {
        try {
            const response = await axios.get(`${backend_url}/api/user/checkauth`, {
                withCredentials: true,
            })
            if (response.data.success) {
                setIsLogin(true)
                await getAdminInfo()
            } else {
                setIsLogin(false)
            }
        } catch (error) {
            if (!error.response) {
                console.error(`Backend server unreachable at ${backend_url}:`, error.message)
            } else if (error.response.status !== 401) {
                console.error("Auth check failed:", error.response.data?.message || error.message)
            }
            setIsLogin(false)
        }
    }
    useEffect(() => {
        checkAuth();
    }, [])
    const value = { showSidebar, setShowSidebar, isLogin, getAdminInfo, setIsLogin, adminData, setAdminData, backend_url, navigate }
    return (
        < AdminContext.Provider value={value} >
            {children}
        </AdminContext.Provider >
    )
}
export default AdminContextProvider 