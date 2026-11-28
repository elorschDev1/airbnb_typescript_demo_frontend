import AdminNavbar from "../components/AdminNavbar"

const ClientReviews = () => {

    const retrieveClientReviews=async () => {
        const getReviews=await fetch("http://localhost:3000/client-reviews");
        const reviewsData=await getReviews.json();
        console.log(reviewsData);
        return reviewsData;
        
    }


    try {
     retrieveClientReviews();
    } catch (error) {
        console.log(error);
    }








  return (
    <>
    <AdminNavbar/>

    <section className="statsReviewSection">

        <div className="card shadow shadow-lg bg-white p-1 rounded-3 d-flex justify-content-center align-items-center">
            <div className="d-flex flex-row">
            <span className="fw-bold" id="clientReviewAverageRatingData"><i className="fas fa-star" style={{ color: '#FFD700' }} id="clientReviewPageStarIcon"></i> 4.8</span><span className="maxTotalRatingScale">/5</span>
            </div>

            <p>Average Rating</p>
        </div>
        <div className="card shadow shadow-lg bg-white p-1 rounded-3 d-flex justify-content-center align-items-center">
             
            <p id="totalRecordedReviews" className="fw-bold"><i className="fa-solid fa-comment" id="reviewsMessageIcon"></i>  124</p>
            <p>Total Reviews</p>

        </div>
        <div className="card shadow shadow-lg bg-white p-2 rounded-3">

            <h5 className="fw-semibold">Rating Breakdown</h5>

            <div className="progressIndicatorSection">

                <div>
                <span className="fw-semibold">5 stars</span>
                </div>
                <div>
                
                <div className="progress">
                    <div className="progress-bar bg-info" 
                    role="progressbar" 
                    style={{width:'78%'}}
                    aria-valuenow={78}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    
                    
                    ></div>
                </div>

                </div>
                <div>
                    <span>78%</span>
                </div>

                 <div>
                <span className="fw-semibold">4 stars</span>
                </div>
                <div>
                
                <div className="progress">
                    <div className="progress-bar bg-info" 
                    role="progressbar" 
                    style={{width:'14%'}}
                    aria-valuenow={14}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    
                    
                    ></div>
                </div>

                </div>
                <div>
                    <span>14%</span>
                </div>


                 <div>
                <span className="fw-semibold">3 stars</span>
                </div>
                <div>
                
                <div className="progress">
                    <div className="progress-bar bg-info" 
                    role="progressbar" 
                    style={{width:'5%'}}
                    aria-valuenow={5}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    
                    
                    ></div>
                </div>

                </div>
                <div>
                    <span>5%</span>
                </div>

                 <div>
                <span className="fw-semibold">2 stars</span>
                </div>
                <div>
                
                <div className="progress">
                    <div className="progress-bar bg-info" 
                    role="progressbar" 
                    style={{width:'2%'}}
                    aria-valuenow={2}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    
                    
                    ></div>
                </div>

                </div>
                <div>
                    <span>2%</span>
                </div>

                 <div>
                <span className="fw-semibold">1 star</span>
                </div>
                <div>
                
                <div className="progress">
                    <div className="progress-bar bg-info" 
                    role="progressbar" 
                    style={{width:'1%'}}
                    aria-valuenow={1}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    
                    
                    ></div>
                </div>

                </div>
                <div>
                    <span>1%</span>
                </div>






            </div>





        </div>




    </section>

    <section className="actualReviews"></section>
    </>
  )
}

export default ClientReviews