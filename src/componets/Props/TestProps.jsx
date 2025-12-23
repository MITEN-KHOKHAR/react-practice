import React from "react";
import UserCard from "./UserCard";

// const user = {
//   name: "Miten",
//   age: 22,
//   city: "Ahmedabad",
//   skills: ["React", "AI", "Design"]
// };

const users = [
  {
    id: 1,
    name: "Miten",
    age: 22,
    hobby: ["coding", "drawing"]
  },
  {
    id: 2,
    name: "Rohan",
    age: 30,
    hobby: ["cricket", "gaming"]
  }
];

// export default function TestProps() {
//   return <UserCard data={user} />;
// }

export default function TestProps() {
    return (
    <>
      {users.map((user) => (
        <UserCard key={user.id} info={user} />
      ))}
    </>
  );
}
