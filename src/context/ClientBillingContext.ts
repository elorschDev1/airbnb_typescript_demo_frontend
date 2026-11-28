import { createContext, type Dispatch, type SetStateAction,useContext } from "react";

interface ClientBillingInterface{
    phoneNumberToBill:string;
    setPhoneNumberToBill:Dispatch<SetStateAction<string>>;
    durationOfStay:number;
    setDurationOfStay:Dispatch<SetStateAction<number>>
    paymentUpdateID:number;
    setPaymentUpdateID:Dispatch<SetStateAction<number>>;
}




const ClientBillingContext=createContext<ClientBillingInterface|undefined>(undefined);

export const  useClientBilling=()=>{
    const context = useContext(ClientBillingContext);
  if (!context) {
    throw new Error("useClientBilling must be used within a ClientBillingProvider");
  }
  return context;
}


export default ClientBillingContext;