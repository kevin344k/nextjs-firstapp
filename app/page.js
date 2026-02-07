import Users from "@/components/Users"
async function fetchUsers() {
  const res = await fetch("https://reqres.in/api/users?page=2", {
    headers: {
      "x-api-key": "reqres_3a1f6ddad6ce4e988d8dba1ef4fe2456",
    },
  });
  const data = await res.json();
  return data.data;
}

async function Home() {
  const users = await fetchUsers();
  return (
<Users users={users}></Users>
  );
}

export default Home;
