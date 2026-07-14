import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='bg-white rounded-2xl overflow-hidden shadow-md hover:translate-y-2 transition-all hover:shadow-2xl  duration-300 cursor-pointer'>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFileView(featuredImage)} alt={title}
                className='w-full h-64 object-cover transition-transform duration-300 hover:scale-105' />

            </div>
            <h2
            className='text-xl font-bold text-center text-gray-800 py-5'
            >{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard