function Hero() {
  return (
  <div className="cotaier">
  <div className="row p-4 mb-5 border-top">
    <h1 className=" text-center mt-5 "> People </h1>
  </div>
  <div
  className="row p-5 text-muted "
  style= {{ lineheight: "1.8", fontSize: "1.2em"  }}
  > 
  <div className= "col-6 p-5 text-center"> 
    <img src = "media/nithinKamath.jpg" style ={{borderRadius:"100%",width: "50%" }}/> 
    <h4 className="mt-5">Nithin Kamath  </h4>
    <h5> Founder, CEO </h5>
  </div>
 <div className = "col-6 p-5">
  <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome<br/> 
  the hurdles he faced during his decade long stint as a trader. Today,<br/>
  Zerodha has changed the landscape of the Indian broking industry.
 </p>

  <p>He is a member of the SEBI Secondary Market Advisory Committee<br/>
  (SMAC) and the Market Data Advisory Committee (MDAC). </p> 

 <p>Playing basketball is his zen.</p>

Connect on  <a href="" className="text-decoration-none"> HomePage </a>/
<a href="" className="text-decoration-none">TradingQnA</a> /
<a href="" className="text-decoration-none">Twitter</a>
 </div>
  </div>
  </div>
  );
}

export default Hero;