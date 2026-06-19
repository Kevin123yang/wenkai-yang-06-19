import { useEffect, useMemo, useState } from "react"
import { userApi } from "../api/userApi"

// bonus task: create a useUsers custom hook to encapsulate the fetching/filtering/sorting logic and state management

export const useUsers = (filtering:string, sorting:string)=> {
    const [users, setUser] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string| null>(null)
    useEffect(()=>{
        const fetchUser = async () => {
            setError(null)
            setLoading(true)
            try{

                const data = await userApi.getUser()
                if(data.success !== true){
                    throw new Error("Failed fetch User")
                }
                if((data.data.length) === 0){
                    throw new Error("No users found")
                }
                setUser(data.data)
            }catch(e:any){
                setError(e.message)
            }finally{
                setLoading(false)
            }
    
        }
        fetchUser()
    },[])
    const filterUser = useMemo(() => {
        let newUser = [...users]
        if(filtering !== ""){
            newUser = newUser.filter((user:any)=> user.role === filtering)
        }
        newUser.sort((a,b)=> b.displayName.localeCompare(a.displayName))
        if(sorting !== "desc"){
            newUser = newUser.sort((a,b)=> a.displayName.localeCompare(b.displayName))
        }
        return newUser
    },[users, filtering, sorting])
    return {users:filterUser, loading, error}
}