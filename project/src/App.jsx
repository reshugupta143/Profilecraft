import React, { useState } from 'react'
import Form from './componant/Form'
import Card from './componant/card'

const App = () => {
  const [usersData, setUsersData] = useState([])

  return (
    <div className='h-full w-full '>
     
      <Form usersData={usersData} setUsersData={setUsersData}/>



     < div className='h-full flex gap-4' >
      {
          usersData.map((elem) => {
            return <Card elem={elem} />
          })
        }
     </div>
    </div>
  )
}

export default App
