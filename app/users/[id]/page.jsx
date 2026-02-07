async function getUser(id) {
  const res = await fetch(`https://reqres.in/api/users/${id}`, {
    headers: {
      "x-api-key": "reqres_3a1f6ddad6ce4e988d8dba1ef4fe2456",
    },
  });
  const data = await res.json();
  return data.data;
}

async function UserPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  return (
    <div className="bg-gray-400 p-4 rounded-md">
      <img src={user.avatar} alt="" className="m-auto my-4"/>
      <h3 className="text-3xl font-bold">
        {user.id} {user.first_name} {user.last_name}
      </h3>
      <p>email: {user.email}</p>
    </div>
  );
}

export default UserPage;
