import React from "react";
import Hero from "../../../assets/images/draw.png";
import { PageLogo } from "../../../components/PageLogo/PageLogo";
import PageMenu from "../../../components/PageMenu/PageMenu";
import { about } from "../../../TestData/pageMenuData";
import "./history.scss";
import Accordion from "react-bootstrap/Accordion";
import { ImQuotesLeft } from "react-icons/im";
import Slider from "react-slick";

export const History = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <>
      <div className="history-div">
        <div className="story-banner">
          {" "}
          <img alt="" src={Hero} width="100%" />
          <center>
            <h1>OUR HISTORY</h1>
          </center>
        </div>
        <PageMenu menuItems={about} />
        <PageLogo />

        <center>
          <div className="col-md-7 mobile-pad">
            <h2>Nurturing Young Minds for More Than a Decade</h2>
            <p className="first-para">
              From the initial group of 18 students who began their journey in
              1915 to the vibrant community of 325 students today—and more than
              5,000 alumni who have ventured to renowned colleges and
              universities both here and abroad—the students who thrive at
              Canterbury are those who embody the School's founding values of
              intellectual achievement and moral character.
            </p>
          </div>
        </center>

        <div className="col-md-8 offset-md-2 row row-cols-1 row-cols-lg-2 g-2 g-lg-3">
          <div className="col">
            <div className="history-details">
              <div className="history-img">
                {/* <img src={OldImg} width="100%" /> */}
              </div>
              <hr />
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    <h5>Our Founder..Mrs. Olusola Oluyinka Olaitan</h5>
                  </Accordion.Header>
                  <Accordion.Body>
                    <p>
                      Mrs. Olusola Oluyinka Olaitan founded Canterbury Schools.
                      She held a degree in Education with thirty-eight years
                      work experience in teaching and school management.
                    </p>
                    <p>
                      Mrs Olaitan worked at a number of schools in Lagos
                      including in Lagos including State, Private and Foreign
                      Schools. She was also the pioneering principal of a
                      Redeemed School in Lagos.
                    </p>
                    <p>
                      With a vision from God, Mrs Olaitan was able to establish
                      the Junior School in January 2003 and the Secondary School
                      in September 2006.The schools have grown respectively and
                      have continued to maintain the vision.
                    </p>
                    <p>
                      Mrs Olusola Olaitan had the fear of God; she was a
                      disciplinarian but a lover of children and a goal achiever
                      by His grace. She was committed and dedicated to moulding
                      and shaping the lives of Canterbury students academically
                      and spiritually to allow them excel in their future
                      endeavours.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>{" "}
              <hr />
            </div>
          </div>{" "}
          <div className="col">
            <div className="history-details">
              <div className="history-img2"></div>
              <hr />
              <Accordion defaultActiveKey="0" flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>
                    <h5>THE CANTERBURY JOURNEY</h5>
                  </Accordion.Header>
                  <Accordion.Body>
                    <h4>A Story of Faith, Purpose, Growth and Excellence</h4>
                    <p>
                      Every great journey begins with a vision, and ours began
                      with a heart for God and a passion for nurturing young
                      lives.
                    </p>
                    <p>
                      On 6 January 2003, Canterbury International School
                      opened its doors in two duplexes in Ajah, Lagos, with
                      just six pupils and a conviction that would become the
                      foundation of everything we stand for. Founded on the
                      desire to raise children for the Kingdom of God, the
                      vision was clear: to nurture individuals who would be
                      academically excellent, morally upright and equipped to
                      make a meaningful global impact as responsible citizens
                      of their country and the world.
                    </p>
                    <p>
                      Over two decades later, that vision remains unchanged.
                      What has changed is the size of the dream, the reach of
                      our impact and the many lives that have become part of
                      our story.
                    </p>
                    <p>
                      From our humble beginnings, Canterbury has grown into a
                      thriving educational community of over 350 students,
                      supported by a dedicated team of passionate educators
                      and professionals. The introduction of our High School
                      in September 2006 and the establishment of our Boarding
                      House in 2007 were defining milestones in our
                      development. Over the years, we have continued to invest
                      in our facilities, strengthen our workforce, embrace
                      technology and improve our academic offerings.
                    </p>
                    <p>
                      Our educational approach has evolved into a carefully
                      integrated blend of the British and Nigerian curricula,
                      enriched by quality learning resources and international
                      standards. Our growing involvement in professional
                      associations, international partnerships and
                      recognitions, including the British Council
                      International School Award and Pearson Partner
                      Institution status, reflects our determination to remain
                      progressive, relevant and committed to educational
                      excellence.
                    </p>
                    <p>
                      Yet, our greatest achievements cannot be measured by
                      buildings, numbers or accolades alone. They are found in
                      the lives of our students and the remarkable journeys of
                      our graduates. From doctors and accomplished
                      professionals to individuals making their mark in
                      multinational organisations and on global platforms, our
                      alumni continue to demonstrate the possibilities that
                      emerge when knowledge, character and purpose are
                      nurtured together.
                    </p>
                    <p>
                      At Canterbury, we believe education must go beyond the
                      classroom. Our Christian faith is woven into the fabric
                      of our institution, influencing our decisions,
                      relationships, activities and approach to learning. In
                      2020, we formally articulated our identity through six
                      core values: Commitment, Integrity, Impact, Teamwork,
                      Excellence and Faith in God. These are more than guiding
                      principles; they are the standards by which we measure
                      our growth and the character we seek to instil in every
                      member of our community.
                    </p>
                    <p>
                      Our commitment to making a difference also extends
                      beyond our school gates through scholarship support for
                      children from low-income backgrounds, annual visits to
                      orphanages and engagement with underserved communities.
                    </p>
                    <p>
                      Our journey has not been without its challenges. The
                      COVID-19 pandemic tested our resilience and
                      adaptability, but our embrace of technology and
                      purposeful organisational strategies enabled us to
                      navigate that period successfully, emerging stronger and
                      better equipped for the future.
                    </p>
                    <p>
                      We remain deeply grateful to the parents who have
                      trusted us, the staff who have served with dedication
                      and the students and alumni who continue to make us
                      proud. Their contributions, encouragement and
                      recommendations have been invaluable in shaping the
                      Canterbury story.
                    </p>
                    <p>
                      As we look to the future, our aspirations include
                      establishing a permanent home with enhanced facilities,
                      expanding our reach, strengthening our academic
                      offerings and achieving even greater recognition locally
                      and internationally.
                    </p>
                    <p>
                      Our journey is far from over. We remain committed to
                      raising a generation of Christ-centred individuals who
                      will lead with integrity, serve with purpose, pursue
                      excellence and make a lasting impact wherever they go.
                    </p>
                    <p>
                      From six pupils in two duplexes to a growing community
                      of over 350 students, the story of Canterbury is proof
                      that vision, hard work, unwavering commitment and faith
                      in God can produce something truly remarkable.
                    </p>
                    <p>
                      This is our journey. This is our legacy in the making.
                      This is Canterbury.
                    </p>
                    <p>
                      With God, all things are possible.
                    </p>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
              <hr />
            </div>
          </div>
        </div>
        <center>
          <div className="col-md-7 history-quote mobile-pad">
            <div className=" d-md-flex remarkable-logo">
              <div className="col-md-5">
                <hr />
              </div>
              <div className="col-md-2">
                <center>
                  {" "}
                  <ImQuotesLeft className="quote" />
                </center>
              </div>

              <div className="col-md-5">
                <hr />
              </div>
            </div>
            <p>
              Canterbury has remained deeply anchored in the same academic
              vision, progressive spirit, and values-centered approach that
              guided its founding more than 100 years ago. These principles
              continue to differentiate us in today's boarding school market and
              underscore our unique ability to develop tomorrow's intellectual
              and ethical leaders.{" "}
            </p>
          </div>
        </center>

        <div className="remarkable2 mobile-pad">
          <center>
            <div className="col-md-7">
              <h1>HISTORICAL TIMELINE</h1>
              <div className="slider-container col-md-4">
                <Slider {...settings}>
                  <div>
                    <div className="history-dates">
                      <center>
                        <h1>2017</h1>
                        <p>
                          Canterbury school launched their{" "}
                          <span>state of the art science labouratory</span>. The
                          Lab has over 50 science equipments
                        </p>
                      </center>
                    </div>
                  </div>
                  <div>
                    <div className="history-dates">
                      <center>
                        <h1>2018</h1>
                        <p>
                          Canterbury school students went on their first {""}
                          <span>excursion trip to the Netherlands</span>. The
                          trip lasted for a week
                        </p>
                      </center>
                    </div>
                  </div>
                  <div>
                    <div className="history-dates">
                      {" "}
                      <center>
                        <h1>2024</h1>
                        <p>
                          Canterbury <span>school joined educare</span>. The
                          world leading education management software.
                        </p>
                      </center>
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </center>
        </div>
      </div>
    </>
  );
};
