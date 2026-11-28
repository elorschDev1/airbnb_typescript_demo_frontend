import { useState } from "react";
import { useNavigate } from "react-router-dom";


import AdminNavbar from "../components/AdminNavbar";

const AmenitiesAdditionForm = () => {

     /*when dealing with a form that allows multiple options to be selected in a react typescript set up, the key thing
     is to declare and initialize an array with elements whose values will actually match that of the individual
     checkbox's element value*/


    const AMENITIES=[
     'Air Conditioner','Alarm','Backup Generator','En suite', 'Fibre Internet',
     'Furnished','Serviced','Service Charge Included','Walk In Closet',
     'Balcony','BBQ','CCTV','Electric Fence','Borehole','Garden','Gym',
     'Lift or Elevator','Parking','Bus Stop','Shopping Centre','Golf Course',
     'Hospital','Scenic View','School','Sea View'
     ];

    const [selectedAmenities,setSelectedAmenities]=useState<string[]>([]);
    const [additionalAmenity,setAdditionalAmenity]=useState<string>("");
    const [additionalAmenityErrorMessage,setAdditionalAmenityErrorMessage]=useState<string>("");
    const [amenityDescription,setAmenityDescription]=useState<string>("");
    const [amenityDescriptionErrorMessage,setAmenityDescriptionErrorMessage]=useState<string>("");
    const [serverResponse,setServerResponse]=useState<string>("");
    const navigate=useNavigate();


    const handleAmenityChange=(e:React.ChangeEvent<HTMLInputElement>)=>{

     const {value,checked}=e.target;

     if(checked)setSelectedAmenities((initiallySelectedAmenities)=>[...initiallySelectedAmenities,value]);

     
     else setSelectedAmenities((initiallySelectedAmenities)=>initiallySelectedAmenities.filter((initiallySelectedAmenity)=>initiallySelectedAmenity!==value))

   
     if(checked&&additionalAmenityErrorMessage!==""){
          setSelectedAmenities((initiallySelectedAmenities)=>[...initiallySelectedAmenities,value]);
          setAdditionalAmenityErrorMessage("");


     }
 

}


    const handleAdditionalAmenityChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
      if(additionalAmenityErrorMessage!=="")setAdditionalAmenityErrorMessage("");
      setAdditionalAmenity(e.target.value);
    }

    const handleAmenityDescriptionChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
     if(amenityDescriptionErrorMessage!=="")setAmenityDescriptionErrorMessage("");
     setAmenityDescription(e.target.value);

    }

    const handleSubmit=(e:React.FormEvent)=>{
     e.preventDefault();

     let formIsValid:boolean=true;


     if(selectedAmenities.length===0&&additionalAmenity==""&&amenityDescription==""){
          setAdditionalAmenityErrorMessage("Pick at least one amenity from the list or describe one you may have");
          formIsValid=false;
          setTimeout(()=>setAdditionalAmenityErrorMessage(""),800);
     }


     if(selectedAmenities.length===0&&additionalAmenity!==""&&amenityDescription==""||
     selectedAmenities.length>0&&additionalAmenity!==""&&amenityDescription==""){
          setAmenityDescriptionErrorMessage("Give a description for the amenity you want to add.");
          formIsValid=false;
          setTimeout(()=>setAmenityDescriptionErrorMessage(""),800);
     }

     if(additionalAmenity==""&&amenityDescription!==""){
          setAdditionalAmenityErrorMessage("You have to fill in the amenity for which you have provided a description.");
          formIsValid=false;
          setTimeout(()=>setAdditionalAmenityErrorMessage(""),800);
     }

     console.log(selectedAmenities);

     if(formIsValid){
        try {
          const submitAmenities=async()=>{
               const req=await fetch("http://localhost:3000/add-amenities",{
                    method:"POST",
                    headers:{
                         "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        amenities:selectedAmenities,
                         additionalAmenity,
                         amenityDescription
                    })
               });

               const res=await req.json();
               const {success,message,code}=res;
               if(success===true){
                    setServerResponse(message);
                    setTimeout(()=>navigate(0),1000);
               }
               if(success===false&&code=="23505")setServerResponse("These amenities already exist, retry.");
          
          }

          submitAmenities();
          
        } catch (err) {
          console.error(err);

 
          
        }







          
     }

    }



    return (
    <>
    <AdminNavbar/>
     
     <form className="p-2 m-2 group-form-offset-3" id="amenitiesForm" onSubmit={handleSubmit}>
        <h3>Select the amenities you have:</h3>

       {AMENITIES.map((amenity)=>(

          <div className="form-check"  key={amenity}>
               <input type="checkbox" name="amenities[]" 
               className="form-check-input"
               id={`${amenity}-amenity`} value={amenity} 
              
               checked={selectedAmenities.includes(amenity)}
               onChange={handleAmenityChange}
               
               />

          <label htmlFor={`${amenity}-amenity`} className="form-check-label">{amenity}</label>
          </div>

       ))}

         <div className="mb-2 p-1" id="additionalAmenityContainer">
          <label htmlFor="additionalAmenity" className="form-label">Any Other Amenity:</label>
          <input type="text" className="form-control" id="additionalAmenity" value={additionalAmenity} onChange={handleAdditionalAmenityChange} name="additionalAmenity" />
          <p className="fw-bold text-danger">{additionalAmenityErrorMessage}</p>

          <input name="amenityDescription" id="amenityDescription" placeholder="Briefly describe your amenity" className="form-control mt-3" value={amenityDescription} onChange={handleAmenityDescriptionChange}/>
          <p className="fw-bold text-danger">{amenityDescriptionErrorMessage}</p>  
     

           <button className="btn p-3 mt-3 mb-2 rounded-4 bg-dark text-white" type="submit">Save</button>
           <p className="fw-bold">{serverResponse}</p>
       
       </div>

     
         
       
       
     



     </form>



    </>
   
     )
}

export default AmenitiesAdditionForm