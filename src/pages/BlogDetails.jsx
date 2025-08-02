import React from 'react'
import { useLocation } from 'react-router-dom';
import Header from '../common/Header';
import { blogs } from '../Data/Blogs';

export default function BlogDetails() {
    let uselocation=useLocation(); 
    let currentId=uselocation.pathname.split('/')[2]
    let currentData=blogs.filter((v)=>v.id==currentId)[0]
  return (
  <>
    <Header/>
        <h1>{currentData.title}</h1>
               </>
  )
}
