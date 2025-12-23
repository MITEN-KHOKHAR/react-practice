import { useRef } from "react";

export default function FormRefExampleFocus() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Read values using ref
    const names = nameRef.current.value;
    const emails = emailRef.current.value;

    console.log("Name:", names);
    console.log("Email:", emails);

    // Clear inputs
    nameRef.current.value = "";
    emailRef.current.value = "";

    // Focus again on first input
    nameRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter name"
        ref={nameRef}
      />

      <input
        type="email"
        placeholder="Enter email"
        ref={emailRef}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
