import "./Navbar.css";
const Navbar = () => {
  return (
    <>
    <div id='main-div'>
    <div>
      <ul id='logo-move'>
         <li><img id="logo" src="https://zerodha.com/static/images/logo.svg" alt="Logo" /></li>
      </ul>
    </div>
    <div id='child2-div'>
    <ul id='nav-move'>
        <li><a href="">Signup</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Products</a></li>
        <li><a href="">Pricing</a></li>
        <li><a href="">Support</a></li>
        <div class="menu">&#9776;</div>
   </ul>
   </div>
    </div>
    <br />
  
   </> 
  )
}


export default Navbar;