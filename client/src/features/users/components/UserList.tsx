import { useState } from "react";
import { useUsers } from "../hooks/useUser";
import type { UserRole } from "../types/user.types";
import styles from "./UserList.module.css";
import { LoadingSpinner } from "../../../shared/components/LoadingSpinner";
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
 
  });
}

export function UserList() {
  // 🔴 TODO:
  // 1. use controlled component
  // 2. Fetch users from http://localhost:4000/api/users (bonus: extract to userApi.ts)
  // 3. be able to filter by role and sort by name (asc/desc) using the select inputs
  // 4. Display loading/error states, show "No users found" when the list is empty,
  //    otherwise render a <tr> for each user using .map() — remember the key prop
  // 5. use useMemo hook to optimize the rendering performance
  // bonus: create a useUsers custom hook to encapsulate the fetching/filtering/sorting logic and state management

  // don't change, helper function to get the CSS class for the role badge
  const [role, setRole] = useState("")
  const [sortByName, setSortByName] = useState("")
  const { users, loading, error } = useUsers(role, sortByName);
  const getRoleBadgeClass = (role: UserRole) => {
    if (role === "admin") return `${styles.roleBadge} ${styles.roleAdmin}`;
    if (role === "agent") return `${styles.roleBadge} ${styles.roleAgent}`;
    return `${styles.roleBadge} ${styles.roleViewer}`;
  };
  if(loading) return <LoadingSpinner/>
  if(error) return <div>Error:{error}</div>
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Users</h1>
      </div>

      <div className={styles.controls}>
        <label>
          Role
          <select value={role} onChange={(e)=> setRole(e.target.value)}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="viewer">Viewer</option>
          </select>
        </label>

        <label>
          Sort by Name
          <select value={sortByName} onChange={(e)=> setSortByName(e.target.value)}>
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </label>

        <span className={styles.resultCount}>
          {/* 🔴 Todo: replace hardcoded count with actual count after filtering */}
          {users.length} users
        </span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Display Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created At</th>
          </tr>
        </thead>

        <tbody>
          {/* 🔴 TODO: replace hardcoded rows with filteredAndSorted.map() */}
          {users.map((user: any) => (
            <tr key={user.id}>
              <td>{user.displayName}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <span className={getRoleBadgeClass(user.role)}>{user.role}</span>
              </td>
              <td>{formatDate(user.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
