import React from 'react'

const Form = ({ usersData, setUsersData }) => {
    const [naam,setnaam]=React.useState("")
      const [desig,setDesig]=React.useState("")
      const [email,setEmail]=React.useState("")
      const [number,setNumber]=React.useState("")
      const [image,setImage]=React.useState("")
  return (
    <div  className='m-10  px-4 py-2 w-80 h-100 flex  gap-4' >
        <form className='flex flex-col gap-8 ' onSubmit={(e)=>{e.preventDefault(); console.log("form submitted")
         const newUser = {
      name: naam,
      email: email,
      mobile: number,
      designation: desig,
      imageurl: image
    }

    setUsersData([...usersData, newUser])
      setnaam("")
      setDesig("")
      setEmail("")
      setNumber("")
      setImage("")

     }}>
       <input value={naam} onChange={(e=>{return setnaam(e.target.value) 
     })} className=" border border-gray-300 rounded px-4 py-2 w-80" type="text" name="username" placeholder="Username" />
      <input value={email} onChange={(e=>{return setEmail(e.target.value)
      })} className="border border-gray-300 rounded px-4 py-2 w-80" type="email" name="email" placeholder="email" />
      <input value={number} onChange={(e=>{return setNumber(e.target.value)
      })} className="border border-gray-300 rounded px-4 py-2 w-80" type="number" name="number" placeholder="mobile no" />
      <input value={desig} onChange={(e=>{return setDesig(e.target.value)
      })} className="border border-gray-300 rounded px-4 py-2 w-80" type="text" name="designation" placeholder="Designation" />
      <input value={image} onChange={(e=>{return setImage(e.target.value)
      })} className="border border-gray-300 rounded px-4 py-2 w-80" type="url" name="image" placeholder="image url here" />
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-40" type="submit">Register</button>
       </form>
    </div>
   
  )
}

export default Form
