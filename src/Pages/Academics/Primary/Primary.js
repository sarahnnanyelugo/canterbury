import React, { useEffect, useState, useRef } from "react";
import { PageLogo } from "../../../components/PageLogo/PageLogo";
import PageMenu from "../../../components/PageMenu/PageMenu";
import { academics } from "../../../TestData/pageMenuData";
import Hero from "../../../assets/images/primary-girl.png";
// import Hero from "../../../assets/images/girl.png";
import Eyfs from "../../../assets/images/primary-group2.png";
import Decor1 from "../../../assets/images/spiral.png";
import Scrabble from "../../../assets/images/scrabble.png";
import Decor3 from "../../../assets/images/star.png";
import "./primary.scss";
import { FaComputerMouse } from "react-icons/fa6";
import { PiSneakerMove } from "react-icons/pi";
import { MdOutlineCleanHands } from "react-icons/md";
import { SiElectronbuilder } from "react-icons/si";
import { FaNotesMedical } from "react-icons/fa";
import Accordion from "react-bootstrap/Accordion";
import { BsFillTrophyFill } from "react-icons/bs";
import { Desktop, TabletAndBelow } from "../../../Utils/mediaQueries";

export const Primary = () => {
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
      <div className="primary-div">
        <div className="primary-banner ">
          <div className="d-md-flex">
            {" "}
            <div className="col-md-6 offset-md- heading" ref={headingRef}>
              <img alt="" src={Decor1} width="34px" height="34px" />
              <br />

              <h1
                style={{
                  transform: inViewHeading
                    ? "translateX(0)"
                    : "translateX(-100px)",
                  opacity: inViewHeading ? 1 : 0,
                  transition: "transform 2s ease, opacity 2s ease",
                }}
              >
                WELCOME TO CANTERBURY{" "}
                <span>
                  PRIMARY
                  <span
                    style={{
                      color: "grey",
                      fontSize: "40px",
                      marginLeft: "-20px",
                    }}
                  >
                    <BsFillTrophyFill className="trophy" />
                  </span>
                </span>
              </h1>
              <Desktop>
                {" "}
                <p>
                  Where Young Minds Blossom and Lifelong 
                  <span style={{ color: "#fff" }}>earning Begins</span>
                </p>
              </Desktop>
            </div>
            <div className="col-md-6">
              {" "}
              <img alt="" src={Hero} width="100%" />
              <img alt="" src={Decor3} className="offset-md-11 cube" />
            </div>
          </div>
          <TabletAndBelow>
            {" "}
            <p>
              Where Young Minds Blossom and Lifelong 
              <span style={{ color: "#fff" }}>earning Begins</span>
            </p>
          </TabletAndBelow>
        </div>{" "}
        <PageMenu menuItems={academics} />
        <PageLogo />
        <div className="col-md-8 eyfs-body offset-md-2 d-md-flex mobile-pad">
          <div className="col-md-8">
            <h2>ELEMENTARY SCHOOL</h2>
            <h6>MESSAGE FROM THE ELEMENTARY SCHOOL PRINCIPAL</h6>
            <h4>Welcome to Canterbury International</h4>
            <p>
              Welcome to the Junior School of Canterbury International School! <br / >
It is my pleasure to welcome you to the Junior School of Canterbury International School, a vibrant learning community where young minds are nurtured, talents are discovered, potential is developed and lifelong foundations for success are established.
At Canterbury International School, we believe that every child is unique and deserves an enriching educational experience that recognises their individual abilities, encourages curiosity and inspires a genuine love for learning.
            </p>
            <h6>Our School Structure and Curriculum
</h6>
            <p>
The Junior School comprises our Kindergarten and Primary sections, catering for children from the early years through to the end of primary education. Our Kindergarten section includes Toddlers 1 and 2, as well as KG 1 and KG 2, while our Primary section runs from Year 1 to Year 6.
Our educational programme is built around a carefully integrated blend of the British and Nigerian curricula, providing our pupils with a balanced, broad-based and internationally relevant educational experience. This approach combines the academic depth, skills-based learning and global perspectives of the British curriculum with the cultural awareness, national values and essential learning requirements of the Nigerian curriculum.
Through this blend, we aim to develop pupils who are academically competent, culturally grounded, globally minded and adequately prepared for future educational opportunities and challenges.
            </p>
            <h6>Our Commitment to Excellence
</h6>
            <p>
As the Academic Lead of the Junior School, I work closely with our dedicated team of teachers and support staff to ensure that teaching, learning and pupil development remain at the heart of everything we do.
We are committed to maintaining high academic standards, promoting effective teaching practices, providing meaningful learning experiences and creating opportunities for every child to make measurable progress. We also believe that a strong partnership between the school and parents is essential to the successful development of every learner.
We therefore encourage open communication, active parental involvement and shared responsibility in supporting our children's academic, social, emotional and personal growth.            </p>
            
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
            <img alt="" src={Eyfs} width="100%" />
          </div>
          <div className="col-md-6 rudiments2">
            <p>
             We recognise that education extends beyond textbooks, classroom lessons and academic assessments. A truly enriching educational experience must provide children with opportunities to discover their interests, explore their talents, develop practical skills and build confidence.
For this reason, we offer a variety of extracurricular activities designed to promote physical fitness, creativity, intellectual development, teamwork and personal expression. These include:
            </p>
            <ul>
            <li> <strong>HIIT and Physical Fitness:</strong> Encouraging healthy habits, physical endurance, coordination and an active lifestyle.</li>
 <li>
              <strong>Coding:</strong> Introducing pupils to computational thinking, digital literacy, creativity and foundational technology skills.

            </li>
            <li>
            <strong> Ballet:</strong> Developing grace, balance, coordination, discipline and artistic expression.

            </li>
            <li><strong>Hip-Hop Dance</strong>: Providing opportunities for creative movement, rhythm, confidence and self-expression.
</li>
<li><strong>Chess Club:</strong> Strengthening strategic thinking, concentration, logical reasoning and decision-making.
</li>
<li><strong>Football Club:</strong> Promoting teamwork, sportsmanship, discipline, resilience and physical development.
</li>
<li><strong>Swimming:</strong> Building water confidence, coordination, physical fitness and essential swimming skills.
</li>
<li><strong>Home Makers:</strong> Developing creativity, practical life skills, resourcefulness and independence.
</li>

            </ul>
           <p>In addition to these activities, we continually seek opportunities to expose our pupils to enriching experiences, competitions, educational programmes, collaborative projects and other activities that broaden their horizons and help them discover their individual strengths.
</p>

          </div>
        </div>
        <div className="col-md-10 offset-md-1">
                      <h6>A Future of Possibilities
</h6>

          
          <p>At Canterbury International School Junior School, our aspiration is not simply to prepare children for their next class or examination, but to equip them with the knowledge, skills, values and confidence they need to navigate an ever-changing world.
We want our pupils to become thoughtful problem-solvers, creative thinkers, responsible citizens and compassionate individuals who understand the value of hard work, integrity, teamwork and excellence.
As we continue this journey of discovery, growth and achievement, we invite you, our parents and prospective families, to partner with us in making every learning experience count.</p>
  <p>Once again, welcome to the Junior School of Canterbury International School, where every child matters and every potential deserves an opportunity to flourish.
</p>
<p>Warm regards, <br />
<strong>Kolawole A.M.</strong> <br />
<em>Academic Lead – Junior School Canterbury International School</em>
</p>
</div>
        
      
        <div className="col-md-8 offset-md-2 row row-cols-3 row-cols-lg-5 g-0 g-lg-0 prowess">
          {/* <div className="col">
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
          </div>{" "} */}
          <div className="col">
            <div className="prowess-inner">
              <MdOutlineCleanHands className="icon" />

              <h3>100%</h3>
              <p>Healthy learning environment</p>
            </div>
          </div>{" "}
          {/* <div className="col">
            <div className="prowess-inner">
              <SiElectronbuilder className="icon" />

              <h3>Building a Foundation</h3>
              <p>Academic, Nutrition, and Fitness mastery</p>
            </div>
          </div>{" "} */}
          {/* <div className="col">
            <div className="prowess-inner">
              <FaNotesMedical className="icon" />

              <h3>100%</h3>
              <p>Medical record documentation</p>
            </div>
          </div> */}
        </div>
        <div className="col-md-10 offset-md-1 elementary-details mobile-pad d-md-flex">
          <div className="col-md-7">
            {" "}
            <h2>Primary Division</h2>
            
                  <h5>Curriculum</h5>
                
                 
                  <div className="d-md-flex">
                    <ul>
                      <li>Number Work (Numeracy)</li>
                      <li>Letter Work (Literacy)</li>
                      <li>Social Habits</li>
                      <li>Rhymes</li>
                      <li>Bible Stories</li>
                      <li>Phonics</li>
                      <li>Health Habits</li>
                    </ul>
                    <ul>
                      <li>Painting/Colouring</li>
                      <li>ICT (Kindergarten 2)</li>
                      <li>French</li>
                      <li>Speech Transition</li>
                      <li>Handwriting</li>
                      <li>Structure Art</li>
                      <li>Picture Reading</li>
                    </ul>
                  </div>
                  <h5>Year 1 - 3</h5>
                  <div className="d-md-flex">
                    {" "}
                    <ul className="col-6">
                      <li>Mathematics</li>
                      <li>
                        English Language (Grammar, Comprehension,
                        Phonics,Composition, Spelling)
                      </li>
                      <li>Science</li>
                      <li>Quantitative Reasoning</li>
                      <li>Verbal Aptitude</li>
                      <li>Literature</li>
                      <li>Music</li>
                      <li>Fine Art</li>
                    </ul>{" "}
                    <ul className="col-6">
                      <li>Christian Religious Studies</li>
                      <li>Civic Education</li>
                      <li>Social Studies</li>
                      <li>Information Technology (ICT)</li>
                      <li>French Language</li>
                      <li>Physical Education</li>
                      <li>Writing</li>
                      <li>Speech Transition</li>
                      <li>Scrabble</li>
                    </ul>
                  </div>
                  <h5>Year 4 - 6</h5>
                  <div className="d-md-flex">
                    {" "}
                    <ul>
                      <li>Mathematics</li>
                      <li>
                        English Language (Grammar, Comprehension,
                        Phonics,Composition, Spelling)
                      </li>
                      <li>Science</li>
                      <li>Quantitative Reasoning</li>
                      <li>Verbal Aptitude</li>
                      <li>Literature</li>
                      <li>Music</li>
                      <li>Fine Art</li>
                    </ul>{" "}
                    <ul>
                      <li>Christian Religious Studies</li>
                      <li>Civic Education</li>
                      <li>Social Studies</li>
                      <li>Information Technology (ICT)</li>
                      <li>French Language</li>
                      <li>Physical Education</li>
                      <li>Writing</li>
                      <li>Speech Transition</li>
                      <li>Scrabble</li>
                    </ul>
                  </div>
             
          </div>
          <div className="col-md-5">
            <img alt="" src={Scrabble} width="100%" />
          </div>
        </div>
      </div>
    </>
  );
};
