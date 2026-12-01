import React, { useState } from "react";
import Hero from "../../../assets/images/assembly2.png";
import { PageLogo } from "../../../components/PageLogo/PageLogo";
import PageMenu from "../../../components/PageMenu/PageMenu";
import { admission } from "../../../TestData/pageMenuData";
import "./apply.scss";
import { Link } from "react-router-dom";
export const Apply = () => {
  const [activeIndex, setActiveIndex2] = useState(1);
  const handleClick2 = (index) => setActiveIndex2(index);
  const checkActive = (index, className) =>
    activeIndex === index ? className : "";
  const checkActive2 = (index, className) =>
    activeIndex === index ? className : "";
  return (
    <>
      <div className="apply-div">
        {" "}
        <div className="contact-banner">
          {" "}
          <img alt="" src={Hero} width="100%" />
          <center>
            <h1>Applying to Canterbury</h1>
          </center>
        </div>
        <PageMenu menuItems={admission} />
        <PageLogo />
        <div className="col-md-8 offset-md-2 apply-call mobile-pad">
          <h1>Let's do this!</h1>
          <p>
            Choosing Canterbury International means choosing a life-changing
            educational experience - and we couldn't be more excited that you're
            ready to jump in and join us!{" "}
          </p>
          <h3>The Admissions Process</h3>
     
                 <h4>Our admission process and requirements can be accessed through our official portal below;</h4>
                 <Link to={"https://canterbury.educare.school/admission-form"} target="_blank" className="portal">https://canterbury.educare.school/admission-form</Link>

        </div>

      
        <center>
          <div className="sign-off col-md-7">
            <center>
              <p>
                If you have any additional questions along the way, please call
                the admission office at <br />
                +234 818 868 9843 or email us at
                <a href="mailto:  admission@canterburyint.org">
                  {" "}
                  admission@canterburyint.org
                </a>
              </p>
            </center>
          </div>
        </center>
        <hr />
        <div className="sunset">
          <center>
            <div className="col-md-5">
              <h1>
                Begin <span style={{ color: "#de7c0d" }}>Your Journey</span>
              </h1>
              <p style={{ color: "#fff" }}>WE CAN'T WAIT TO HAVE YOU.</p>
            <Link to={"https://canterbury.educare.school/admission-form"} target="_blank" className="portal-btn">Apply Today</Link>
            </div>
          </center>
        </div>
      </div>
    </>
  );
};
