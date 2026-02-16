import Input from "./components/input"

function App() {
 
  return (
    <>
    <div className="flex flex-col justify-center items-center p-4 m-4">
    <h2 className="text-xl font-bold">Props Passing </h2>
    <Input type="text" eyeicon={false} placeholder="Enter Your Name"/>
    <Input type="number" eyeicon={false} placeholder="Enter Your Number"/>
    <Input type="email"  eyeicon={false} placeholder="Enter Your email"/>
    <Input type="password" eyeicon={true} placeholder="Enter Your password"/>
    </div>
    </>
  )
}

export default App
