import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getUsers } from "../../services";

function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    // staleTime: 1000 * 10
  });

  if(error) return <p>error: {error.message}</p>
  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.firstName}</li>
        ))}
      </ul>
    </>
  );
}

export default Users;


// ! data, error , isLoading manual version...

// import { useEffect, useState } from "react";
// import { getUsers } from "../../services";

// function Users() {
//   const [datas, setDatas] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const users = async () => {
//       try {
//         const userData = await getUsers();
//         setDatas(userData);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     users();
//   }, []);

//   if (error) return <p>{error}</p>;

//   if (isLoading) return <p>loading...</p>;

//   return (
//     <div>
//       <ul>
//         {datas.map((data) => (
//           <li key={data.id}>{data.firstName}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Users;
