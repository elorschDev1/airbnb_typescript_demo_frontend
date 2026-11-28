import {useState,type ReactNode} from "react";
import ClientBillingContext from "./ClientBillingContext";

interface ClientBillingProps{
    children:ReactNode;
}

const ClientBillingProvider=({children}:ClientBillingProps)=>{
    const [phoneNumberToBill,setPhoneNumberToBill]=useState("");
    const [durationOfStay,setDurationOfStay]=useState(0);
    const [paymentUpdateID,setPaymentUpdateID]=useState(0);
    return(
          <ClientBillingContext.Provider value={{
      phoneNumberToBill,setPhoneNumberToBill,
      durationOfStay,setDurationOfStay,
      paymentUpdateID,setPaymentUpdateID
      }}>
        {children}
      </ClientBillingContext.Provider>
    )
}

export default ClientBillingProvider;