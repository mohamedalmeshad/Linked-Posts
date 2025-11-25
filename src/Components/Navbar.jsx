import React, { useContext } from "react";
import LinkedPostsIcon from "./LinkedPostsIcon";
import { Link, useNavigate } from "react-router-dom";
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { isLoggedIn, setIsLoggedIn, setUserData } = useContext(AuthContext);
  const toLogin = useNavigate();
  function logOut() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    toLogin("/login");
    setUserData(null);
  }
  return (
    <HeroNavbar className="shadow">
      <NavbarBrand>
        <LinkedPostsIcon className="overflow-hidden" />
        <p className="font-bold text-[#1877F2]">
          <Link to={"/"}>Linked Posts</Link>
        </p>
      </NavbarBrand>
      <NavbarContent justify="end">
        {!isLoggedIn ? (
          <>
            <NavbarItem className="hidden lg:flex">
              <Button variant="bordered" color="primary">
                <Link to={"/login"}>Log In</Link>
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button color="primary">
                <Link to={"/register"}>Sign Up</Link>
              </Button>
            </NavbarItem>
          </>
        ) : (
          <>
            <NavbarItem>
              <Button color="primary">
                <Link to={"/profile"}>Profile</Link>
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button color="danger" onPress={logOut}>
                Log Out
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroNavbar>
  );
}
