import { Link, useParams } from "react-router-dom";

function ProductDetail() {
    const param = useParams();
  return (
    <>
      <h1>Product Detail Page!</h1>
      <p>{param.productId}</p>
      <p><Link to=".." relative="path">Back</Link></p>
    </>
  );
}

export default ProductDetail;
