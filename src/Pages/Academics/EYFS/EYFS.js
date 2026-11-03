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
            <p>
              I am excited to begin the academic year as the EYFS
              Head Teacher, serving Legacy families for 14 years alongside the most
              talented staff in Lagos State, Nigeria.
            </p>
            <p>
              Our school family values academic rigor, safety, building strong
              social skills and daily physical fitness to reach our vision of
              every child to and through college. We believe in holding a high
              academic bar with 80% mastery, because that will prepare our
              scholars for lifelong success. We believe in addressing the whole
              child and offer differentiation, support, and enrichment to meet a
              child where he or she is by offering daily intervention to close
              academic gaps, enrichment activities such as Future Problem
              Solving and related arts such as music, art, STEAM lab, and media
              encouraging our scholars to explore talents they may not have
              known they had! Finally, we believe that elementary-aged children
              need to move! We understand what research says about learning and
              physical activity, which is why we are the Numnber 1 EYFS
              in  Lagos State, Nigeria that offers physical education for every scholar,
              every day.
            </p>
            <p>
              We commit to putting “scholars before self” because our children
              deserve only the best, but we need your partnership to ensure the
              success of every child too. Important things you can do are:{" "}
            </p>
            <ol className="">
              <li>
                Have your child at school by <strong>8:00 am</strong> daily.
              </li>
              <li>
                Check that your child is wearing <strong>sneakers</strong> and
                in uniform before leaving home.
              </li>
              <li>
                Each night, <strong>check the Caterbury School Folder </strong>
                for homework and information from the teacher.
              </li>
              <li>
                <strong>Communicate</strong> with your child’s teacher
                frequently.
              </li>
            </ol>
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
            <p>
              We will strive to create a school atmosphere in which every
              scholar can find success through hard work.
            </p>
            <p>
              Subject areas taught include: English Language Arts (English,
              reading, spelling, writing, and speaking), mathematics, science,
              social studies, health, art, music, and physical education.{" "}
            </p>
            <p>
              Special efforts are made to meet the individual needs of our
              scholars through individualized instruction, small group
              instruction, and the use of technological devices.
            </p>
            <p>
              Our school has clearly defined learning objectives following the
               Lagos State Standards for College and Career Readiness.
            </p>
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
