import CARDIMG from "../../assets/Card.png"
import Style from "./hero.module.css"

export default function Hero (){

return(
<>
<section className={Style.hero}>

  <div className="container">
    <div className="d-flex justify-content-between align-items-center">
     <div className="col-md-6">

        <h1>
              The <span>#1</span> Job Board for <br />
              Hiring or Find your next <br />
              job in <span>Egypt</span>
            </h1>

        <p>
              Each month, more than 3 million job seekers turn to website in
              their search for work, making over 140,000 applications every
              single day
            </p>    

     </div>

     <div col-md-6 text-center>
        <img src={CARDIMG} alt="card" className="img-fluid" />

     </div>


    </div>

</div>




</section>


</>



)



}
