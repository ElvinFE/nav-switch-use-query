import React from 'react'
import Nav from '../components/nav'
import { Outlet } from 'react-router'

function Layout() {
  return (
    <>
    <Nav/>
    <Outlet/>
    </>
  )
}

export default Layout