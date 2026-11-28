import {useState}from 'react';
import { Form } from 'react-bootstrap';
import NavigationMenu from './NavigationMenu';
import { useNavigate } from 'react-router';



const AddReviewForm=()=>{
    const [clientName,setClientName]=useState<string>("");
    const [clientNameError,setClientNameError]=useState<string>("");
    const [clientReview,setClientReview]=useState<string>("");
    const [clientReviewError,setClientReviewError]=useState<string>("");
    const [backendResponse,setBackendResponse]=useState<string>("");
    const  navigate=useNavigate();

    const handleUserNameChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    if(clientNameError!=="")setClientNameError("");
    setClientName(e.target.value);
    }

    const handleReviewChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
     if(clientReviewError!=="")setClientReviewError("");
     setClientReview(e.target.value);
    }

    const handleFormSubmission=(e:React.FormEvent)=>{
        e.preventDefault();
        let formIsValid:boolean=true;
          if(clientName===""){
            setClientNameError("Kindly fill in your name if you wish to leave a review.");
            formIsValid=false;
        }
        if(clientName!==""&&clientName.length<3){
            setClientNameError("Your name should not be less than 3 characters long.");
            formIsValid=false;
        }
        if(clientName!==""&&clientName.length>3&&clientName.length>20){
            setClientNameError("Your name should not be longer than 20 characters.");
            formIsValid=false;
        }
        if(clientReview===""){
            setClientReviewError("Kindly leave a review that we can assess.");
            formIsValid=false;
        }
        if(clientReview.length<3&&clientReview!==""){
            setClientReviewError("Please provide a more understandable review message");
            formIsValid=false;
        }
        if(clientReview.length>250){
            setClientReviewError("Please provide a more understandable review message");
            formIsValid=false;
        }
          if(formIsValid==true){
            try{
                   const handleReviewData=async()=>{
                    const sendReview=await fetch("http://localhost:3000/addReviews",{
                        method:"POST",
                        headers:{
                            "Content-Type":"application/json"
                        },

                        body:JSON.stringify({clientName,clientReview})
                    });
                    
                    const serverResponse=await sendReview.json();
                    console.log(serverResponse);
                    setBackendResponse(serverResponse.message);
                    setTimeout(()=>{
                        setBackendResponse("");
                        navigate("/");
                    },1500);
                }
                handleReviewData();
             

            }catch(err){
                console.error(err)
            }
    
        }

        

    }


    return(
        <>
        <NavigationMenu/>
        <Form className='form d-flex flex-column justify-content-center align-items-center p-2 m-2' noValidate onSubmit={handleFormSubmission} >
         <Form.Group className='p-3 mb-3'>
         <Form.Label>Your Name:</Form.Label>
            <Form.Control type="text" value={clientName} onChange={handleUserNameChange}/>
            <Form.Text className='text-danger'>{clientNameError}</Form.Text>

         </Form.Group>
         <Form.Group className='p-3 mb-3'>
              <Form.Label>Leave A Message:</Form.Label>
            <Form.Control as="textarea" value={clientReview} onChange={handleReviewChange}/>
            <Form.Text className='text-danger'>{clientReviewError}</Form.Text>

         </Form.Group>
            <Form.Group className='p-3 mb-3'>
         {backendResponse=="Thanks for your feedback."?<p className='text-success fw-bold'>{backendResponse}</p>:<p className='text-danger'>{backendResponse}</p>}
        </Form.Group>
        <Form.Group className='p-3 mb-3'>
            <button className="bg-primary rounded-3 text-white p-2">Add Review</button>
        </Form.Group>
        </Form>
        </>
    )
}

export default AddReviewForm;