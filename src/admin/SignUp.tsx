import { useState} from "react";
import { Form } from "react-bootstrap";
import PhoneInput from 'react-phone-number-input';
import {parsePhoneNumberFromString} from "libphonenumber-js";
import 'react-phone-number-input/style.css';
import NavigationMenu from "../components/NavigationMenu";
const SignUp = () => {

  const [userName,setUserName]=useState<string>("");
  const [userNameError,setUserNameError]=useState<string>("");
  const usernamePattern:RegExp=/^[A-Za-z\s']+$/;
  const [email,setEmail]=useState<string>("");
  const [emailError,setEmailError]=useState<string>("");
  const emailPattern:RegExp=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const [phoneValue,setPhoneValue]=useState<string|undefined>("");
  const [phoneValueError,setPhoneValueError]=useState<string>("");
  const [adminPhoneNumber,setAdminPhoneNumber]=useState<string>("");
  
  const [password,setPassword]=useState<string>("");
  const [passwordError,setPasswordError]=useState<string>("");
  const [avatarUrl,setAvatarUrl]=useState<File|null>(null);
  const [avatarUrlError,setAvatarUrlError]=useState<string>("");
  const allowedImageExtensions:string[]=["image/jpg","image/jpeg","image/png","application/pdf"];
  

  const handleUserNameChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setUserName(e.target.value);
    if(userNameError!=="")setUserNameError("");
  }
  
  const handleEmailChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setEmail(e.target.value);
    if(emailError!=="")setEmailError("");
  }

  const handlePasswordChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setPassword(e.target.value);
    if(passwordError!=="")setPasswordError("");
  }

  const handleFileChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    if(e.target.files){
      setAvatarUrl(e.target.files?.[0]);
    }
  }

  const handleSignUp=(e:React.FormEvent)=>{
    e.preventDefault();
    let formIsValid:boolean=true;

     if(userName===""){
            setUserNameError("Fill in your name.");
            formIsValid=false;
      }
    
       if(userName!=="" && userName.length < 3){
       setUserNameError("Your name should not be less than 3 characters long.");
      formIsValid=false;
       }

      if(userName!=="" && userName.length > 25){
      setUserNameError("Your name should not be longer than 25 characters.");
      formIsValid=false;
      }

      if(userName!==""&&userName.length>=3&&userName.length<=25&&usernamePattern.test(userName)===false){
            setUserNameError("Ensure your name is in a valid format.");
            formIsValid=false;
        }

      if(email===""){
            setEmailError("Provide an email address that can be used to contact you.");
            formIsValid=false;
        }

      if(email!==""&&emailPattern.test(email)===false){
            setEmailError("Ensure the email you have provided is valid.");
            formIsValid=false;
        }

       if(!phoneValue){
          setPhoneValueError("Kindly provide your phone number for contacting.");
          formIsValid=false;
       }
       
       else{
      
        const phoneNumber=parsePhoneNumberFromString(phoneValue);
        
         if(!phoneNumber||!phoneNumber.isValid()){
           setPhoneValueError("Invalid phone number, ensure its in the correct format.");
                formIsValid=false;
            }

          if(phoneNumber?.isValid()){
            setAdminPhoneNumber(phoneNumber.number);
          }
        
       }

       if(avatarUrl!==null){
        if(allowedImageExtensions.includes(avatarUrl.type)===false)setAvatarUrlError("Ensure you upload a photograph or pdf file as your avatar.");
        if(avatarUrl.size/1024>5000)setAvatarUrlError("Your avatar should not be larger than 5mb in size.");  
       }

      if(formIsValid){
        console.log("The form is valid.");
        const formData=new FormData();
        formData.append("userName",userName);
        formData.append("email",email);
        formData.append("password",password);
        formData.append("phoneNumber",adminPhoneNumber);
        if(avatarUrl!==null&&avatarUrlError=="")formData.append("avatarUrl",avatarUrl);

        const signupPropertyOwner=async()=>{
           const sendData=await fetch("http://localhost:3000/signup",{
            method:"POST",
            body:formData
           });

           const dataResponse=await sendData.json();
           console.log(dataResponse);
        }

        signupPropertyOwner();
      
        
      }

  }



  return (
    <>
    <NavigationMenu/>
    <section className="bg-light p-3 m-2">
        <Form className="d-flex flex-column justify-content-center align-items-center p-2 m-2" onSubmit={handleSignUp}>
            <Form.Group className="p-3 mb-3">
              <Form.Label className="mb-2">User Name:</Form.Label>
              <Form.Control type="text" value={userName} onChange={handleUserNameChange}/>
              <p className="fw-bold text-danger">{userNameError}</p>
            </Form.Group>
            <Form.Group className="p-3 mb-3">
              <Form.Label className="mb-2">Email Address:</Form.Label>
              <Form.Control type="email" value={email} onChange={handleEmailChange}/>
              <p className="fw-bold text-danger">{emailError}</p>
            </Form.Group>
            <Form.Group className="p-3 mb-3">
              <Form.Label className='mb-2'>Phone Number:</Form.Label>
              <PhoneInput
              international
              countryCallingCodeEditable={false}
              defaultCountry="KE"
              value={phoneValue}
              onChange={setPhoneValue}
              numberInputProps={{className:"form-control"}}
                />
             <p className="text-danger fw-bold">{phoneValueError}</p>
            </Form.Group>
            <Form.Group className="p-3 mb-3">
              <Form.Label className="mb-2">Password:</Form.Label>
              <Form.Control type="password" value={password} onChange={handlePasswordChange}/>
              <p className="fw-bold text-danger">{passwordError}</p>
            </Form.Group>
            
            <Form.Group className="p-3 mb-3">
              <Form.Label className="mb-2">Upload Your Avatar:</Form.Label> 
              <Form.Control type="file"  accept="image/*,.pdf" onChange={handleFileChange}/>
              <p className="fw-bold text-danger">{avatarUrlError}</p>
            </Form.Group>

            <Form.Group className="p-3 mb-3">
               <button className="bg-primary text-white p-2 m-2 rounded-4">Save Details</button>
            </Form.Group>
        </Form>
    </section>
    </>
  )
}

export default SignUp