import { Link, useNavigate } from "react-router-dom";

function HomePage(){
    const navigate = useNavigate();

    function navigateHandler(){
    navigate("/products");
    }

    return <>
    <h1>Home Page</h1>
    <Link to={"/products"}>Go to Products</Link>
    <div>
        <button onClick={navigateHandler}>Navigate</button>
    </div>
    </> 
}

export default HomePage;