import React from 'react'
import logo from '/public/photos/logo.png'
import { House, Album, Video, FolderOpen, LogOut } from "lucide-react";


const App = () => {

  return (
    <div id = "main-page" className = " flex flex-col min-h-screen">
      <div id = "header" className ="flex justify-between h-24 bg-blue-900">

        <div id = "logo-section" className = "flex items-center">   

        <img src = {logo} className = "m-2 w-16 h-16"/>

        <div id = "logo-text" className = "m-2 text-2xl font-bold text-yellow-300">
          Teacher Dashboard
        </div>
        </div>

        <div id ="menu-btns" className="flex items-center gap-4 m-4 text-xl text-gray-50">
          <div className="flex items-center font-bold text-yellow-300 underline underline-offset-8"> 
            <House className = "m-2 text-yellow-300"/> 
            Home
          </div>
          <div className = "flex items-center" >
            <Album  className = "m-2"/>
            Class List
            </div>
          <div className = "flex items-center">
            <Video className = "m-2" />
            Assignments
          </div>
          <div className = "flex items-center">
            <FolderOpen className = "m-2" />
            Resources
          </div>
          <div className = "flex items-center">
            <LogOut className = "m-2" />
            Logout
          </div>

        </div>

      </div>

      <div id = "body" className = "flex-1 m-8">

        <div id = "column-1" className="flex gap-6 h-52">

          <div id = "box-1" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Manage Class</h2>
              <span className="m-2 text-gray-400">
                Enroll and manage your 
                <br/>classroom members.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                View
              </button>
              </div>

          </div>

           <div id = "box-2" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Assignments</h2>
              <span className="m-2 text-gray-400">
                Create and review assignments.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-base">
                Manage
              </button>
              </div>

          </div>

           <div id = "box-3" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Live classes</h2>
              <span className="m-2 text-gray-400">
                Host and schedule live video
                <br/>sessions.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Start
              </button>
              </div>

          </div>

           <div id = "box-4" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Time Table</h2>
              <span className="m-2 text-gray-400">
                Upload and manage class
                <br/>schedules.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Upload
              </button>
              </div>

          </div>

        </div>

        <div id = "column-2" className="flex justify-around gap-6 h-52 mt-8">

          <div id = "box-1" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Time Table</h2>
              <span className="m-2 text-gray-400">
                Upload and manage class
                <br/>schedules.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Upload
              </button>
              </div>

          </div>

           <div id = "box-2" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Notifications</h2>
              <span className="m-2 text-gray-400">
                Send and manage 
                <br/>aannouncements or alerts.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Send
              </button>
              </div>

          </div>

           <div id = "box-3" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Results</h2>
              <span className="m-2 text-gray-400">
                Upload and manage student  
                <br/>academic results.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Upload
              </button>
              </div>

          </div>

           <div id = "box-4" className = "border border-gray-50 rounded-lg text-center p-6 w-1/4 shadow-lg border-t-4 border-t-yellow-300 text-xl">
            
              <h2 className="m-2 font-bold">Attendance</h2>
              <span className="m-2 text-gray-400">
                Upload and manage student
                <br/>attendance records.</span>
              <div className = "m-4">
               <button className = "border border-gray-300 rounded-md px-8 py-2 text-sm">
                Upload
              </button>
              </div>

          </div>

        </div>

      </div>

      <div id ="footer" className = "flex items-center justify-center h-24 bg-blue-900 text-xl">
        <div>
          <span className = "text-yellow-300">© 2025 Wood Bridge International School. </span>
          <span className = "text-gray-50">All Rights Reserved.</span></div>
      </div>
    </div>
  )
}

export default App