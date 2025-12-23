import { useNavigate } from "react-router-dom"

function Login() {
    const navigatePath = useNavigate();

    const handleLogin = () => {
        navigatePath("/loginDashBoard");
    }

  return (
    <>
    <div>Login Btn click to Re-Direct in Login Dashboard</div>
    <button className="bg-gray-800 text-white p-3" onClick={handleLogin}>Click</button>
    </>
  )
}
export default Login;