import React from 'react'

const Home = () => {
   const username=localStorage.getItem("Username");
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold">
        Welcome {username ? username : "Guest"} 👋
      </h1>
    </div>
  )
}

export default Home
