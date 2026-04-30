import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import SearchInput from "./components/SearchInput";
import UserList from "./components/UserList";
import useFetch from "./hooks/useFetch";
import { getUsers } from "./services/userService";

export default function App() {
  
  const [search, setSearch] = useState("");

  const { data: users, loading, error } = useFetch(getUsers, {
    onError: () => toast.error("Failed to load users")
  });

  const filteredUsers = useMemo(() => {

    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase().trim())
    );

  }, [users, search]);

  return (

    <main className="app">
      <section className="card">
        <h1 className="title">Users</h1>

        <SearchInput value={search} onChange={setSearch} />

        {loading && <p className="message">loading users...</p>}

        {error && <p className="error">something went wrong so please try again</p>}

        {!loading && !error && <UserList users={filteredUsers} />}
      </section>
    </main>

  );
}
