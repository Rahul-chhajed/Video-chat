import { useState, useCallback } from 'react';

const Home = () => {

   const [email, setEmail] = useState(null);
   const [room, setRoom] = useState(null);


   const handleSubmitForm = useCallback((e) => {
      e.preventDefault();

      console.log(email, room,)

   },
      [email, room]
   );

   return (
      <div className='flex flex-col justify-center items-center min-h-screen'>
         <div className='space-y-8'>
            <h1 className="text-5xl leading-tight font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
               Joining Lobby
            </h1>
            <form className='bg-white p-6 rounded-lg shadow-md w-96' onSubmit={handleSubmitForm}>
               <label htmlFor='email'>Email Id:</label>
               <input className='w-full border p-2 rounded mb-4' type='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} />
               <br />
               <label htmlFor='room'>Room Id:</label>
               <input className='w-full border p-2 rounded mb-4' type='text' id='room' value={room} onChange={(e) => setRoom(e.target.value)} />
               <br />
               <button type='submit' className='w-full bg-blue-500 text-white p-2 rounded'>Join</button>
            </form>
         </div>
      </div>
   )
}


export default Home;
