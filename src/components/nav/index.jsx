import React from "react";
import { Link, Outlet } from "react-router";

function Nav() {
  return (
    <>
      <ul className="text-3xl flex gap-3 ">
        <li>
          <Link to={"/products"}> Products</Link>
        </li>
        <li>
          <Link to={"/users"}>Users</Link>
        </li>
      </ul>
    </>
  );
}

export default Nav;
