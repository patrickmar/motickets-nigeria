// import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import CheckoutForm from "../../components/CheckoutForm";
import { computeOrder } from "../../utils/pricing";
// import { useParams } from "react-router-dom";

type Props = {};

const Checkout = (props: Props) => {
  const location = useLocation();
  const tickets = location?.state?.tickets?.filter((i: any) => i.qty > 0) || [];
  const data = location?.state?.data || {};

  //console.log(data);
  //console.log(tickets);

  const { subTotal: subtotal, totalbookingFee, vat, totalAmount } =
    computeOrder(tickets);

  // Nothing selected (direct visit or refresh without cart): send back to events
  if (tickets.length === 0) {
    return <Navigate to="/events" replace />;
  }

  return (
    <CheckoutForm
      tickets={tickets}
      data={data}
      totalbookingFee={totalbookingFee}
      vat={vat}
      totalAmount={totalAmount}
      subTotal={subtotal}
    />
  );
};

export default Checkout;
