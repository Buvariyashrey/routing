import React from 'react'
import Header from '../common/Header'
import { blogs } from '../Data/Blogs'
import { Link } from 'react-router-dom'

export default function Blog() {
    let allBlogs=blogs.map((v,i)=>{
        return(
            <div className='blogItems' key={i}>
                <h3> {v.title}</h3>
                <p>
                   
                    {v.body}


                    <button> <Link to={`/blog/${v.id}`}>Read More</Link></button>
                </p>
            </div>
        )
    })
  return (
    <>
  <Header/>
              <h1>Blog page</h1>
              <div className='container'>
                {allBlogs}
              </div>
      </>
  )
}
