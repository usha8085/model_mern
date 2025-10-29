import { Link ,Outlet} from "react-router-dom";


const Layout=()=>{
return(
    <>
 <div>
<Link to="home">Home</Link>
<Link to="insert">Insert</Link>
<Link to="display">Display</Link>
<Link to="update">Update</Link>
<Link to="search">Search</Link>
 </div>

 <hr  size='4' color="blue"/>
<Outlet/>
<hr size='4' color="blue" />

www.www.http//:localhostby.com

    <h2>welcome to the layout</h2>

    </>
)
}
export default Layout;