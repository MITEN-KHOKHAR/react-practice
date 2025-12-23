// export default function UserCard({ data }) {
//   return (
//     <>
//       <h2>{data.name}</h2>
//       <p>Age: {data.age}</p>
//       <p>City: {data.city}</p>

//       <h3>Skills</h3>
//       {data.skills.map((s) => (
//         <li>{s}</li>
//       ))}
//     </>
//   );
// }


export default function UserCard({ info }) {
  return (
    <div>
      <h2>{info.name}</h2>
      <p>Age: {info.age}</p>

      <strong>Hobbies:</strong>
      {info.hobby.map((h) => (
        <li>{h}</li>
      ))}
    </div>
  );
}