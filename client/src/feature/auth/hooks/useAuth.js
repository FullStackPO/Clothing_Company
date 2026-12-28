import { useDispatch } from "react-redux";
import { getme, login, register } from "../service/api.auth";
import { setLoading, setUser } from "../state/auth.slice" 

export const useAuth = () => {

    const dispatch = useDispatch()
    
    const handleRegister = async({ email, contact, password, fullname, isSeller = false }) =>{

        const data = await register({ email, contact, password, fullname, isSeller })
        dispatch(setUser(data.user))
        return data.user
    }

    const handleLogin = async({ email, password}) => {

        const data = await login({email, password})
        dispatch(setUser(data.user))
        return data.user
    }

    const handleGetme = async () => {
    try {
        dispatch(setLoading(true));
        const data = await getme();
        dispatch(setUser(data.user));
    } catch (error) {
        console.log(error.message);
    } finally {
        dispatch(setLoading(false));
    }
    }
 
    return { handleRegister, handleLogin, handleGetme }

}