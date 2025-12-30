// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   //ham useState react hook ka use kr rhy hn state variable banany k lye.
//   //jaise ki example me count state variable bna rhy hn jiska initial value 0 h.
//   //setcount function state variable ki value update krny k lye use hota h.
//   //
//   const [count,setcount]= useState(0);
//   const [show, setShow] = useState(true);
//   const[color,setcolor]=useState("white");
//     const toggleShow=()=>{
//         setShow(show ? false : true);
//        }

//   let num=4;

//   const increase=(num)=>{  
//     setcount(count+num);
//     setcolor("green");
//     console.log(count);
//   }
//    const decrease=(num)=>{  
//     setcount(count-num);
//     setcolor("red");
//     console.log(count);
//   }
//   const reset=()=>{
//     setcount(0);
//     console.log(count);
//   }


//   return (
//   <div>
//     <button  onClick={toggleShow}>{show ? "Hide" : "Show"}</button>
//     <br />
//       {show && 
//       <div style={{backgroundColor:"yellow", textAlign:"center", margin:"auto", marginTop:"20px", borderRadius:"10px"}}>
//     <button onClick={() => increase(num)}>+</button>
//     <h1 style={{color:color}}>  {count}</h1>
//     <button disabled={count==0 || count-num<0} onClick={() => decrease(num)}>-</button>
//     <br /> 
//    <button onClick={reset}>Reset</button>
//     </div> 
//     }
  
//   </div>
//   );
 
    

// }

// export default App







// import { useState } from 'react'
// import './App.css'

// function App() {

//   // Counter states
//   const [count, setCount] = useState(0);
//   const [show, setShow] = useState(true);
//   const [color, setColor] = useState("black");

//   // Task 5: Controlled input
//   // const [text, setText] = useState("");

//   // Task 10: Login / Logout
//   // const [isLogin, setIsLogin] = useState(false);

//   let num = 4;

//   const toggleShow = () => {
//     setShow(!show);
//   }

//   const increase = () => {
//     setCount(prev => prev + num);
//     setColor("green");
//   }

//   const decrease = () => {
//     setCount(prev => prev - num);
//     setColor("red");
//   }

//   const reset = () => {
//     setCount(0);
//     setColor("black");
//   }

//   return (
//     <div style={{ padding: "20px" }}>

//       {/* Counter Section */}
//       <button onClick={toggleShow}>{show ? "Hide" : "Show"}</button>

//       {show && (
//         <div style={{
//           backgroundColor: "yellow",
//           textAlign: "center",
//           marginTop: "20px",
//           borderRadius: "10px",
//           padding: "20px"
//         }}>

//           <button onClick={increase}>+</button>

//           <h1 style={{ color }}>{count}</h1>

//           <button
//             disabled={count === 0 || count - num < 0}
//             onClick={decrease}
//           >
//             -
//           </button>

//           <br /><br />
//           <button onClick={reset}>Reset</button>
//         </div>
//       )}

//       <hr />

//       {/* Task 4: Change Text Color using input */}
//       <h2 style={{ color }}>Change My Color</h2>
//       <input
//         type="text"
//         placeholder="Enter color (red, green, #ff0000)"
//         onChange={(e) => setColor(e.target.value)}
//       />

//       <hr />

//       {/* Task 5: Controlled Input
//       <h2>Controlled Input</h2>
//       <input
//         type="text"
//         placeholder="Type something..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <p>You typed: <strong>{text}</strong></p>

//       <hr /> */}

//       {/* Task 10: Login / Logout
//       <button onClick={() => setIsLogin(!isLogin)}>
//         {isLogin ? "Logout" : "Login"}
//       </button>

//       <h2>
//         {isLogin ? "Welcome User" : "Please Login"}
//       </h2> */}

//     </div>
//   );
// }

// export default App;
import { useState } from 'react'
import './App.css'

function App() {

  // Counter states
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const [color, setColor] = useState("black");
  const [divColor, setDivColor] = useState("yellow");

  // 🔐 Login states
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState("");

  let num = 4;

  // 👥 Multiple users
  const users = [
    { userId: "admin", password: "admin123" },
    { userId: "shweta", password: "shweta123" },
    { userId: "user1", password: "user123" }
  ];

  const handleLogin = () => {
    const validUser = users.find(
      (user) => user.userId == userId && user.password == password
    );

    if (validUser) {
      setIsLogin(true);
      setError("");
    } else {
      setIsLogin(false);
      setError(" Invalid User ID or Password");
    }
  };

  const toggleShow = () => {
    setShow(!show);
  }

  const increase = () => {
    setCount(prev => prev + num);
    setColor("green");
  }

  const decrease = () => {
    setCount(prev => prev - num);
    setColor("red");
  }

  const reset = () => {
    setCount(0);
    setColor("black");
  }

  return (
    <div style={{ padding: "20px" }}>

      {/* 🔐 LOGIN FORM */}
      <h2>Login</h2>

      {!isLogin ? (
        <>
          <input
            type="text"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />

          <button onClick={handleLogin}>Login</button>
          <p style={{ color: "red" }}>{error}</p>
        </>
      ) : (
        <h3 style={{ color: "green" }}>
          ✅ Welcome, {userId}
        </h3>
      )}

      <hr />

      {/* Counter Section */}
      <button onClick={toggleShow}>{show ? "Hide" : "Show"}</button>

      {show && (
        <div style={{
          backgroundColor: divColor,
          textAlign: "center",
          marginTop: "20px",
          borderRadius: "10px",
          padding: "20px"
        }}>

          <button onClick={increase}>+</button>

          <h1 style={{ color }}>{count}</h1>

          <button
            disabled={count === 0 || count - num < 0}
            onClick={decrease}
          >
            -
          </button>

          <br /><br />
          <button onClick={reset}>Reset</button>
        </div>
      )}

      <hr />

      {/* Change DIV Color */}
      <h2>Change Counter Div Color</h2>
      <input
        type="text"
        placeholder="yellow / pink / #00ff00"
        onChange={(e) => setDivColor(e.target.value)}
      />

    </div>
  );
}

export default App;


