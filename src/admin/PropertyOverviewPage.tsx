import { Link } from "react-router-dom";
import { Carousel } from "react-bootstrap";

const PropertyOverviewPage = () => {
  return (
    <section id="propertyOverviewSection">

        <aside className="sideBar">

            <p id="propertyOverviewBrand">Shimoni Get Away Homes</p>



    

                <ul className="list-unstyled" id="propertyOverviewList">
                    <li><Link to="#" className="nav-link">Dashboard</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-home"></i>My Properties</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-calendar-alt"></i>Bookings</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-envelope"></i>Messages</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-chart-line"></i>Analytics</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-cog"></i>Settings</Link></li>
                    <li><Link to="#" className="nav-link"><i className="fas fa-headset"></i>Customer Support</Link></li>
                
                </ul>

            
            

            


        




        
        </aside>

        



      

        <main>
        
        <section id="topMostSection">

            <button className="btn p-3 rounded-3" id="propertyPageBackBtn"><i className="fas fa-arrow-left"></i>Back</button>
            <button className="btn p-3 rounded-3" id="propertyNotificationBtn"><i className="far fa-bell"></i></button>
            <button className="btn p-3" id="propertyManagerBtn"><i className="fas fa-user"></i></button>
        </section>

        <section id="galleryAndInfoSection">

            <div id="propertyImagesSection">
                <Carousel>
                    <Carousel.Item>
                        <img src="/livingRoom.png" alt="Image of a room by Shimoni Get Away Homes"  className="w-100 d-block" loading="lazy"/>

                    </Carousel.Item>

                     <Carousel.Item>
                        <img src="/kitchen.png" alt="Image of a room by Shimoni Get Away Homes"  className="w-100 d-block" loading="lazy"/>

                    </Carousel.Item>


                    <Carousel.Item>
                        <img src="/bathroom.png" alt="Image of a room by Shimoni Get Away Homes"  className="w-100 d-block" loading="lazy"/>

                    </Carousel.Item>

                     <Carousel.Item>
                        <img src="/bedroom.png" alt="Image of a room by Shimoni Get Away Homes"  className="w-100 d-block" loading="lazy"/>

                    </Carousel.Item>



                </Carousel>
        
            </div>


            <div id="informationSection">

                <div id="locationContainer">
                 <h5 className="fw-bold">Shimoni Get Away Homes</h5>
                <p className="fw-semibold"><i className="fas fa-location-dot" id="iconLocation"></i>Wasini Island,Kenya</p>
                </div>

                <div id="houseInformationSection">
                    <p className="fw-bold"><i className="fas fa-bed"></i>3 bedrooms</p>
                    <p className="fw-bold"><i className="fas fa-shower"></i>1 bathroom</p>
                    <p className="fw-bold"><i className="fas fa-users"></i>6 Max Guests</p>
                </div>

                <div id="reviewAndPricingSection">
                    <p className="fw-bold"><i className="fas fa-star" style={{ color: '#FFD700' }}></i>(200) Reviews</p>
                    <p className="fw-bold">Ksh.12500/night</p>
                    <button className="btn bg-dark text-white rounded-3" id="propertyOverviewEditButton">Edit Property</button>

                </div>
               




            </div>





        </section>

        <section id="statCardsSection">


            <div className="card shadow shadow-lg bg-white p-3">
                <p>Property Status</p>
                <p className="fw-bold text-success">Active</p>
                 <p>Your property is visible to users</p>
            </div>
            <div className="card shadow shadow-lg bg-white p-3">
                <p>Ksh 12500 per night</p>
            </div>
            <div className="card shadow shadow-lg bg-white p-3">
                <p>Overall Rating</p>
                <p className="fw-bold">4.8/5</p>
                <p>Based on 200 reviews</p>
            </div>
            <div className="card shadow shadow-lg bg-white p-3">
                <p>Total Reviews</p>
                <p>200</p>
                <p>From Last Month</p>
            </div>
        </section>


        <section>

            <ul id="tabNavigations" className="list-unstyled">
                  <li><Link to="#" className="nav-link">Overview</Link></li>
                    <li><Link to="#" className="nav-link">Amenities</Link></li>
                    <li><Link to="#" className="nav-link">Bookings</Link></li>
                    <li><Link to="#" className="nav-link">Reviews</Link></li>

            </ul>

            <div id="propertyMapAndDetailsSection"> 

                <div id="propertyDetailsSection">
                    <p>A modern and spacious shortlet in Shimoni, with 3 bedrooms, taking a maximum of 6 guests, going for ksh. 12500 a night.</p>

                    <div>
                        <ul className="list-unstyled" id="amenityList">
                            <li><i className="fas fa-check-circle"></i>Free wifi</li>
                            <li><i className="fas fa-check-circle"></i>Air Conditioning</li>
                            <li><i className="fas fa-check-circle"></i>Parking</li>
                            <li><i className="fas fa-check-circle"></i>Balcony</li>
                            <li><i className="fas fa-check-circle"></i>Fully Furnished</li>
                            <li><i className="fas fa-check-circle"></i>24/7 Security</li>
                           
                        </ul>
                    </div>
                </div>

                <div id="propertyMapSection">

        <div className="map-responsive">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.14638776359!2d39.3775403!3d-4.6466319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18403f09a64b3b7f%3A0x7b5d2c1b2f4e5f4c!2sShimoni%2C%20Kenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          title="Shimoni Location"
        ></iframe>
      </div>
                    





                </div>

            </div>



        </section>



        </main>




    </section>
  )
}

export default PropertyOverviewPage