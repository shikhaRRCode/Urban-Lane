import { useEffect, useState } from "react";
import { getAllSellers } from "../services/sellerService";

export default function SellerList() {
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const res = await getAllSellers();
        setSellers(res.data.data); // IMPORTANT: data.data
      } catch (error) {
        console.log(error);
      }
    };

    fetchSellers();
  }, []);

  return (
    <div>
      <h3>All Sellers</h3>

      {sellers.map((seller) => (
        <div key={seller._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p><strong>Name:</strong> {seller.first_name} {seller.last_name}</p>
          <p><strong>Email:</strong> {seller.email}</p>
          <p><strong>Mobile:</strong> {seller.mobile_number}</p>
          <p><strong>Status:</strong> {seller.gst_verification_status}</p>
        </div>
      ))}
    </div>
  );
}