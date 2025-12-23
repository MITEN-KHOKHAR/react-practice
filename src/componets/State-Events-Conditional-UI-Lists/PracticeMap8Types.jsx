import React from 'react'

function PracticeMap8Types() {
    const numbers = [1, 2, 3];
    // const result = numbers.map((n) => n - 1);
    // console.log(result);
    // console.log(numbers);
    const users = ["miten", "raj"];
    const result = users.map(name => ({ id: Math.random(), name }));
    console.log(result);
    
  return (
    <>
        {
            // numbers.map((n, i) => n * 2 )
            // numbers.map(n => n * 2)

        }
    </>
  )
}

export default PracticeMap8Types;