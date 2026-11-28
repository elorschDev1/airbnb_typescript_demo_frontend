import { useState,useEffect,useRef } from "react";
import { useClientBilling } from "../context/ClientBillingContext";


const PaymentsProcessingPage=()=>{
    const {phoneNumberToBill,durationOfStay,paymentUpdateID}=useClientBilling();
    const [stkPushStatus,setStkPushStatus]=useState<string>("");
    const [stkPushSuccess,setSTKPushSuccess]=useState<string>("");
    const [isSuccess,setIsSuccess]=useState<boolean>(false);
    const [isLoading,setIsLoading]=useState<boolean>(false);
    const rentalPrice:number=1;
    const totalAmountCharged:number=durationOfStay*rentalPrice;

      /* const retrievePaymentInfo=async()=>{
        const requestDetails=await fetch("http://localhost:3000/callback",{
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }
        });
        const data=await requestDetails.json();
        console.log(data);

       }*/






    const submitPaymentDetails=async()=>{
        try{
            const res=await fetch("http://localhost:3000/clientPayments",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({phoneNumberToBill,totalAmountCharged,insertedBookingID:paymentUpdateID})   
            })
            const data=await res.json();
            console.log(data);
            const {success}=data;
            if(success===false){
                setStkPushStatus("Hi,there could be a technical issue preventing your Mpesa payment, please retry after a few seconds.. ");
                setSTKPushSuccess("false");
                setTimeout(()=>{
                setStkPushStatus("");
                setSTKPushSuccess("");
               },1000);
            }
            else{
                setSTKPushSuccess("true");
                console.log("The stk push process was successful.");
              /*  try{
                     retrievePaymentInfo();

                }catch(error){
                    console.log(`The following error is related to retrieving the payment info: ${error}`)
                }*/
               
            
            }

        }catch(err){
            console.error(err);
        }
    }

    return(
        <>
          <section className='d-flex flex-column justify-content-center align-items-center'>
          <div className="card p-5 m-3 bg-light">
        <div className='bg-white p-2 m-2'>
            <h5 className="text-center text-lead fw-bold">Payment for apartment</h5>
            <p>Price Per Night:{rentalPrice}</p>
            <p>Total Nights: {durationOfStay}</p>
            <p>Total Price: {totalAmountCharged}</p>
        </div>



        <div className='bg-white p-2 m-2'>
            <button className="bg-primary p-2 m-2 rounded-3 text-white" onClick={submitPaymentDetails}>Submit Payment</button>

        </div>

        <div className="bg-white p-2 m-2">
            {stkPushSuccess==="false"?<p className='text-danger fw-bold fs-md'>{stkPushStatus}</p>:<p className="text-success fw-bold fs-md">{stkPushSuccess}</p>}
        </div>
    </div>

    </section>
  

        </>
    )
}

export default PaymentsProcessingPage;