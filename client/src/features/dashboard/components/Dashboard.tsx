import { StatsPanel } from "./StatsPanel";
import { RecentActivity } from "./RecentActivity";
import styles from "./Dashboard.module.css";
import { useEffect, useState } from "react";
import { dashboardApi } from "../api/dashboardApi";
import { LoadingSpinner } from "../../../shared/components/LoadingSpinner";

// http://localhost:4000/api/stats
// http://localhost:4000/api/stats/recent

export function Dashboard() {
  // 🔴 TODO:
  // 1. use "fetch" to get data from http://localhost:4000/api/stats and http://localhost:4000/api/stats/recent
  // 2. display the stats and recent activity data
  // 3. handle loading and error states
  // Bonus: extract the data fetching logic into dashboardApi.ts

  const [data, setData] = useState<any>(null)
  const [recentData, setRecentData] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  useEffect(()=> {
    const fetchApi = async () => {
      setError(null)
      setLoading(true)
      try{

        const data = await dashboardApi.getStats()
        setData(data.data)
        const data2 = await dashboardApi.getRecent()
        setRecentData(data2.data)
        if(data.success != true){
          throw new Error("Failed fetch Stats")
        }
        if(data2.success != true){
          throw new Error("Failed fetch Recent")
        }
      } catch(e:any){
        setError(e.message)
      }finally{
        setLoading(false)
      }
    }
    fetchApi()
  },[])
  if(loading) return <LoadingSpinner/>
  if(error) return <div>Error: {error}</div>
  if(!data) return 
  return (
    <div className={styles.dashboard}>
      <h1>Dashboard</h1>
      <StatsPanel totalTickets={data.totalTickets} openTickets={data.openTickets} avgResolutionTimeSeconds={data.avgResolutionTimeSeconds} slaBreachCount={data.slaBreachCount}/>
      <RecentActivity tickets={recentData}/>
    </div>
  );
}
