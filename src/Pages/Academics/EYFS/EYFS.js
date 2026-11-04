import React, { useEffect, useState, useRef } from "react";
import { PageLogo } from "../../../components/PageLogo/PageLogo";
import PageMenu from "../../../components/PageMenu/PageMenu";
import { academics } from "../../../TestData/pageMenuData";
import Hero from "../../../assets/images/eyfs.png";
import Happy from "../../../assets/images/eyfs.jpg";
import Eyfs from "../../../assets/images/story-time.png";
import Decor1 from "../../../assets/images/spiral.png";
import Decor2 from "../../../assets/images/star.png";
import Decor3 from "../../../assets/images/cube.png";
import "./eyfs.scss";
import { FaComputerMouse } from "react-icons/fa6";
import { PiSneakerMove } from "react-icons/pi";
import { MdOutlineCleanHands } from "react-icons/md";
import { SiElectronbuilder } from "react-icons/si";
import { FaNotesMedical } from "react-icons/fa";
import Accordion from "react-bootstrap/Accordion";
import { Desktop, TabletAndBelow } from "../../../Utils/mediaQueries";
import CalModal from "../CalModal";
import SubjectTab from "../SubjectTab/SubjectTab";

export const EYFS = () => {
  const [inViewHeading, setInViewHeading] = useState(false);
  const headingRef = useRef(null); // Reference for the heading

  useEffect(() => {
    const handleScroll = () => {
      // Heading
      if (headingRef.current) {
        const rect = headingRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.top <= windowHeight && rect.bottom >= 0) {
          setInViewHeading(true);
        } else {
          setInViewHeading(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once on load to check initial position
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <div className="eyfs-div">
        <div className="eyfs-banner2 ">
          <div className="d-md-flex">
            {" "}
            <div className="col-md-6 offset-md- heading " ref={headingRef}>
              <img alt="" src={Decor1} width="34px" height="34px" />
              <br />
              <img alt="" src={Decor2} className="offset-md-11 star" />
              <h1
                style={{
                  transform: inViewHeading
                    ? "translateX(0)"
                    : "translateX(-100px)",
                  opacity: inViewHeading ? 1 : 0,
                  transition: "transform 2s ease, opacity 2s ease",
                }}
              >
                Welcome to Canterbury <span> EYFS</span>
              </h1>
              <Desktop>
                {" "}
                <p>Building Bright Futures, One Little Step at a Time.</p>
              </Desktop>
            </div>
            <div className="col-md-6 ">
              {" "}
              <img alt="" src={Hero} width="100%" className="hero-img" />
              <img alt="" src={Decor3} className="offset-md-11 cube" />
            </div>
          </div>
          <TabletAndBelow>
            {" "}
            <p>Building Bright Futures, One Little Step at a Time.</p>
          </TabletAndBelow>
        </div>{" "}
        <PageMenu menuItems={academics} />
        <PageLogo />
        <div className="col-md-8 eyfs-body offset-md-2 d-md-flex mobile-pad">





          <div className="col-md-8">
            <h2>EARLY YEARS FOUNDATION SCHOOL</h2>
            <h6>MESSAGE FROM THE EYFS HEAD TEACHER</h6>
            <h4>Welcome to Caterbury International</h4>
                        <p>Greetings to our esteemed parents, staff, wonderful children, and friends.</p>

     <p>It is a pleasure to welcome you to the Early Years Foundation Stage (EYFS) of Canterbury International Schools. Today marks the beginning of new possibilities, exciting discoveries, meaningful relationships, and a lifelong love of learning.</p >
   
 <p>We believe every child is unique, capable, curious, and full of potential. Our goal is to provide a safe, inclusive, and nurturing environment where children feel valued and are inspired to explore. Through purposeful play, hands-on experiences, creativity, and meaningful interactions, we support their social, emotional, physical, creative, and intellectual development.</p >
     <p>To our dear parents, we recognise that you are your child's first teachers and most important partners in this journey. We deeply value your trust, cooperation, and involvement. We believe that when the home and school work together, children receive the best possible foundation for success. We therefore encourage open communication, active participation, and a strong partnership between us.</p >
            
            <p>
              <strong>
                The mission of getting our scholars to and through college
                begins now!
              </strong>
            </p>
            <p>With Caterbury International !</p>
            <br />
            {/* <p>Mrs. Schrimmer</p> */}
          </div>
          <div className="col-md-3 offset-md-1">
            <div className="declare">
              <p>
                We must hold a high bar for our scholars in everything that they
                do.
              </p>
            </div>
            <div className="declare">
              <p>
                The partnership between home and school is one of the most
                critical factors to scholar success.
              </p>
            </div>
          </div>
        </div>







        <div className="d-md-flex col-md-8 offset-md-2 mobile-pad">
          <div className="col-md-6">
            <img alt="" src={Eyfs} width="100%" className="adj" />
          </div>
          <div className="col-md-6 rudiments">
            <p>As we move forward, our vision is to create an engaging learning experience that broadens children's horizons, celebrates diversity, and develops international-mindedness. We want our children to understand their world, appreciate different cultures, respect others, and become confident global citizens.
</p>
                              <p>Dear parents and friends, at Canterbury, we do not simply prepare children for the next class; we prepare them for life. We are committed to making every learning experience meaningful, every milestone memorable, and every child's journey special.

            <p>
Once again, thank you for being part of our EYFS family. We look forward to a rewarding partnership filled with growth, discovery, laughter, and remarkable achievements.
</p >

            </p>
            <p>
Together, let us build strong foundations, nurture bright minds, and inspire limitless possibilities.
            </p>
            <p>
Thank you, and God bless you all.
            </p>
           <h6>Mrs Ude (HOD EYFS)</h6>
          </div>
        </div>
        <div className="col-md-8 offset-md-2 row row-cols-2 row-cols-lg-5 g-0 g-lg-0 prowess">
          <div className="col">
            <div className="prowess-inner">
              <FaComputerMouse className="icon" />

              <h3>1.1</h3>
              <p>Technology ratio per scholar</p>
            </div>
          </div>
          <div className="col">
            <div className="prowess-inner">
              <PiSneakerMove className="icon" />

              <h3>30minutes</h3>
              <p>Every scholar, every day</p>
            </div>
          </div>{" "}
          <div className="col">
            <div className="prowess-inner">
              <MdOutlineCleanHands className="icon" />

              <h3>100%</h3>
              <p>Healthy learning environment</p>
            </div>
          </div>{" "}
          <div className="col">
            <div className="prowess-inner">
              <SiElectronbuilder className="icon" />

              <h3>Building a Foundation</h3>
              <p>Academic, Nutrition, and Fitness mastery</p>
            </div>
          </div>{" "}
          <div className="col">
            <div className="prowess-inner">
              <FaNotesMedical className="icon" />

              <h3>100%</h3>
              <p>Medical record documentation</p>
            </div>
          </div>
        </div>
        <div className="col-md-10 offset-md-1 elementary-details">
          <h2>The Elementary Campus</h2>
          <div className="d-md-flex">
            <div
              className="col-md-7"
              style={{ marginTop: "100px", paddingRight: "30px" }}
            >
              {" "}
            
                    <h5>Curriculum</h5>
                  
                    <h5>ELA- EXPEDITIONARY LEARNING & CKLA:</h5>
                    <ul>
                      <li>
                        K-2: Core Module Lessons, Reading Foundations Block,
                        Learning Labs (as applicable)
                      </li>
                      <li>
                        3-4: Core Module Lessons, Additional Language Learning
                        Block
                      </li>
                      <li>
                        Personalized Learning: RAZ-Kids, IXL and Independent
                        Reading
                      </li>
                      <li>
                        Small-Group Intervention: Project Read, Wordflight and
                        Reading Horizons.
                      </li>
                    </ul>
                    <h5>MATH- EUREKA</h5>
                    <ul>
                      <li>
                        Core Lessons including fact fluency, problem solving,
                        math modeling including the use of
                        manipulatives/pictures, and mathematical explanations
                      </li>
                      <li>Personalized Learning: IXL and Zearn</li>
                      <li>
                        Small-Group Intervention: Zearn, Manipulative Practice,
                        Guided Math Approach
                      </li>
                    </ul>
                    <ul>
                      {" "}
                      <h5>INDEPENDENT WORK STATIONS</h5>
                      <li>
                        Independent work stations incorporating independent
                        activities for core concepts that incorporate ELA
                        standards and applications
                      </li>
                    </ul>
                    <ul>
                      {" "}
                      <h5>STEAM LAB</h5>
                      <li>
                        Provides hands on learning to connect classroom
                        instruction to application
                      </li>
                    </ul>
                    <ul>
                      {" "}
                      <h5>LIBRARY</h5>
                      <li>
                        Provides expansion upon Social Studies topics and
                        additional research blocks for more in depth exploration
                        of content topics
                      </li>
                    </ul>
                c
            </div>
            <div className="col-md-5">
              <img alt="" src={Happy} width="100%" className="adj" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="col-md-10 offset-md-1 d-md-flex mt-5"
        style={{ height: "fit-content" }}
      >
        {/* <div className="col-md-4 ">
          <h4>EYFS School Calendar</h4>
          <CalModal />
        </div> */}

        {/* <div className="col-md-7 offset-md-1">
          {" "}
          <SubjectTab />
        </div> */}
      </div>
    </>
  );
};
