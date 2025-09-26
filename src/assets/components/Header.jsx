import React from "react";
import naveen from "../images/naveen.jpg"


function Header(){
    return(
        <>
         <header id="header" class="header dark-background d-flex flex-column">
    <i class="header-toggle d-xl-none bi bi-list"></i>

    <div class="profile-img">
      <img src={naveen} alt="" class="img-fluid rounded-circle"/>
    </div>

    <a href="index.html" class="logo d-flex align-items-center justify-content-center">
      {/* <!-- Uncomment the line below if you also wish to use an image logo --> */}
      <img src="assets/img/logo.png" alt=""/> 
      <h1 class="sitename">Naveen Goswami</h1>
    </a>

    <div class="social-links text-center">
      <a href="#" class="twitter"><i class="fa-brands fa-twitter"></i></a>
      <a href="#" class="facebook"><i class="fa-brands fa-facebook"></i></a>
      <a href="#" class="instagram"><i class="fa-brands fa-instagram"></i></a>
      <a href="#" class="linkedin"><i class="fa-brands fa-linkedin"></i></a>
    </div>

    <nav id="navmenu" class="navmenu">
      <ul>
        <li><a href="#hero" class="active"><i class="fa-solid fa-house"></i>Home</a></li>
        <li><a href="#about"><i class="fa-solid fa-user"></i> About</a></li>
        <li><a href="#resume"><i class="fa-solid fa-file"></i> Resume</a></li>
        <li><a href="#portfolio"><i class="fa-solid fa-images"></i> Portfolio</a></li>
        <li><a href="#services"><i class="fa-solid fa-server"></i> Services</a></li>
        {/* <li class="dropdown"><a href="#"><i class="bi bi-menu-button navicon"></i> <span>Dropdown</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
          <ul>
            <li><a href="#">Dropdown 1</a></li>
            <li class="dropdown"><a href="#"><span>Deep Dropdown</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul>
                <li><a href="#">Deep Dropdown 1</a></li>
                <li><a href="#">Deep Dropdown 2</a></li>
                <li><a href="#">Deep Dropdown 3</a></li>
                <li><a href="#">Deep Dropdown 4</a></li>
                <li><a href="#">Deep Dropdown 5</a></li>
              </ul>
            </li>
            <li><a href="#">Dropdown 2</a></li>
            <li><a href="#">Dropdown 3</a></li>
            <li><a href="#">Dropdown 4</a></li>
          </ul>
        </li> */}
        <li><a href="#contact"><i class="fa-solid fa-address-book"></i>Contact</a></li>
      </ul>
    </nav>

  </header>

        
        </>
    )
}

export {Header}