// Child
// export default function Child({ onClickEvent }) {
//   // const submit = () => alert("submit data");
//   return (
//     <>
//     <button className="bg-amber-600" onClick={onClickEvent}>Click Me</button>

//     </>
//   )
// }


// export default function Child({ name, ...rest }) {
//   return (
//     <>
//       <p>Name: {name}</p>
//       <pre>{JSON.stringify(rest)}</pre>
//     </>
//   );
// }


export default function Card({ children }) {
  return <div className="box">{children} ddfsdfsdf</div>;
}


