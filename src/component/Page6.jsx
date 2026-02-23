import './Page6.css'
function Page6(){
    return(
        <>
        <main className="container">
            <div className="row1">
                <div className="sideline"></div>
                <p className="contact1">Contact us</p>
                <div className="sideline"></div>
            </div>
            <p className="Contact2">Contact For Any Query</p>
            {/* Main content */}
            <div className="row2">
                <div className="left">
                    <p class="contactnum">Contact number</p>
                    <div className="sideline2"></div>
                    <p>+91 9449340027</p>
                    {/* <p className="address">Adress</p>
                    <div className="sideline2"></div>
                    <p>Dandebhag Road,Main Beach,Gokarna,Karnataka</p> */}


                </div>
                <div className="right">
                    <div className="address-section">
                    <p className="address"> Adress <div className="sideline2"></div></p>
                    </div>
                   
                    <p>Dandebhag Road,Main Beach,Gokarna,Karnataka</p>

                    <div className="inputrow">
                        <input type="text" placeholder="Your Name"/>
                        <input type="email" placeholder="Your email"/>
                        </div>
                        <input type="text" placeholder="subject"/>
                        <textarea placeholder='Message'></textarea>
                        <button>SEND MESSAGE</button>
                        
                    </div>
                </div>
        
        </main>
        </>
    )
}
export default Page6