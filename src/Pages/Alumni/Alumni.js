
import React, { useMemo, useState } from "react";
import {
  FaUsers,
  FaUserGraduate,
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaHeart,
  FaSearch,
  FaAddressCard,
  FaArrowRight,
  FaArrowLeft,
  FaGlobe,
  FaBullhorn,
  FaTimes,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaQuoteLeft,
  FaNetworkWired,
} from "react-icons/fa";
import Img from "../../assets/images/alumni.png";
import Img1 from "../../assets/images/law.png";
import Img2 from "../../assets/images/engr.png";
import Img3 from "../../assets/images/education.png";
import Img4 from "../../assets/images/bizz.png";
import Img5 from "../../assets/images/tech.png";
import Img6 from "../../assets/images/healthcare.png";


import "./alumni.scss";

// ALUMNI SERVICES
const services = [
  {
    title: "Find a Classmate",
    description: "Reconnect with old friends and classmates.",
    icon: FaSearch,
    color: "green",
  },
  {
    title: "Alumni Directory",
    description: "Search our alumni database and discover inspiring stories.",
    icon: FaAddressCard,
    color: "blue",
  },
  {
    title: "Career Opportunities",
    description: "Explore job openings, internships and career advice.",
    icon: FaBriefcase,
    color: "yellow",
  },
  {
    title: "Mentorship",
    description: "Get guidance and support from fellow alumni.",
    icon: FaUsers,
    color: "purple",
  },
  {
    title: "Reunions & Events",
    description: "Attend reunions, networking events and celebrations.",
    icon: FaCalendarAlt,
    color: "pink",
  },
  {
    title: "Give Back to School",
    description: "Support scholarships, projects and the next generation.",
    icon: FaHeart,
    color: "mint",
  },
];

// ALUMNI DIRECTORY DATA
const alumni = [
  {
    id: 1,
    name: "Amaka Uche",
    year: "2012",
    profession: "Healthcare Provider",
    role: "Resident Nurse",
    workplace: "UNN Medical Center",
    image:
     Img6
  },
  {
    id: 2,
    name: "Tunde Okafor",
    year: "2010",
    profession: "Technology",
    role: "Software Engineer",
    workplace: "Google, USA",
    image:
      Img5
  },
  {
    id: 3,
    name: "Chinwe Eze",
    year: "2008",
    profession: "Business",
    role: "Founder & CEO",
    workplace: "Zuri Foods",
    image:
      Img4
  },
  {
    id: 4,
    name: "Bayo Adeyemi",
    year: "2015",
    profession: "Arts & Culture",
    role: "Filmmaker & Director",
    workplace: "Nollywood",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
  },
  {
    id: 5,
    name: "Adaobi James",
    year: "2011",
    profession: "Law",
    role: "Corporate Lawyer",
    workplace: "James & Partners",
    image:
      Img1
  },
  {
    id: 6,
    name: "Emeka Nwosu",
    year: "2009",
    profession: "Engineering",
    role: "Civil Engineer",
    workplace: "Build Africa",
    image:
      Img2
  },
];

// UPCOMING EVENTS
const events = [
  {
    id: 1,
    month: "NOV",
    day: "15",
    title: "Alumni Homecoming",
    type: "School Event",
    location: "Canterbury School Campus",
    time: "10:00 AM – 4:00 PM",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600",
  },
  {
    id: 2,
    month: "DEC",
    day: "06",
    title: "Career Networking Forum",
    type: "Virtual Event",
    location: "Online",
    time: "5:00 PM – 7:00 PM",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600",
  },
  {
    id: 3,
    month: "FEB",
    day: "14",
    title: "Class of 2015 Reunion",
    type: "School Event",
    location: "Canterbury School Campus",
    time: "12:00 PM – 5:00 PM",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600",
  },
];

// ALUMNI SUCCESS STORIES
const stories = [
  {
    id: 1,
    name: "Dr. Amina Bello",
    year: "2012",
    profession: "Consultant Paediatrician",
    image:
      Img6,
    quote:
      "Canterbury gave me more than an education — it gave me a foundation for life. The values, friendships and support I received still guide me today.",
  },
  {
    id: 2,
    name: "Tunde Okafor",
    year: "2010",
    profession: "Software Engineer",
    image:
     Img5,
    quote:
      "My journey started in the classrooms of Canterbury. Today, I am grateful for the teachers and experiences that helped shape my career.",
  },
  {
    id: 3,
    name: "Chinwe Eze",
    year: "2008",
    profession: "Founder & CEO",
    image:
     Img4,
    quote:
      "The confidence and discipline I developed at Canterbury continue to inspire everything I do. I am proud to be part of this family.",
  },
  {
    id: 4,
    name: "Bayo Adeyemi",
    year: "2015",
    profession: "Filmmaker & Director",
    image:
      Img3,
    quote:
      "Canterbury encouraged me to dream beyond boundaries. I carry those lessons with me in every project and every new opportunity.",
  },
];

const Alumni = () => {
  // DIRECTORY STATES
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedProfession, setSelectedProfession] = useState("");

  // STORY CAROUSEL STATE
  const [activeStory, setActiveStory] = useState(0);

  // MODAL STATE
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("Join Our Alumni Network");
  const [successMessage, setSuccessMessage] = useState("");

  // FILTER ALUMNI
  const filteredAlumni = useMemo(() => {
    return alumni.filter((person) => {
      const matchesSearch = person.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesYear =
        !selectedYear || person.year === selectedYear;

      const matchesProfession =
        !selectedProfession ||
        person.profession === selectedProfession;

      return matchesSearch && matchesYear && matchesProfession;
    });
  }, [searchTerm, selectedYear, selectedProfession]);

  // MODAL HANDLERS
  const openModal = (title) => {
    setModalTitle(title);
    setSuccessMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSuccessMessage("");
  };

  const handleRegistration = (e) => {
    e.preventDefault();

    // Connect this form to your backend API.
    setSuccessMessage(
      "Thank you! Your information has been received. We look forward to welcoming you."
    );

    e.target.reset();
  };

  // CAROUSEL HANDLERS
  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setActiveStory(
      (prev) => (prev - 1 + stories.length) % stories.length
    );
  };

  const currentStory = stories[activeStory];

  return (
    <main className="alumni-page">

      {/* ===================================
          HERO SECTION
      ================================== */}
      <section className="alumni-hero">

        <div className="hero-content">

          <div className="hero-label">
            <FaUsers />
            <span>Canterbury Secondary School Alumni</span>
          </div>

          <h1>
            Your Journey.
            <span>Your Community.</span>
          </h1>

          <p>
            Stay connected with your classmates, access
            opportunities, give back and keep being part
            of the Canterbury family — no matter where
            life takes you.
          </p>

          <div className="hero-actions">
            <button
              className="hero-primary-btn"
              onClick={() => openModal("Join Our Alumni Network")}
            >
              Join the Alumni Network
              <FaArrowRight />
            </button>

            <button
              className="hero-secondary-btn"
              onClick={() =>
                document
                  .getElementById("alumni-directory")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Alumni
              <FaUsers />
            </button>
          </div>

          <div className="hero-stats">

            <div className="stat-item">
              <FaUsers />
              <div>
                <strong>1,200+</strong>
                <span>Alumni Members</span>
              </div>
            </div>

            <div className="stat-item">
              <FaGraduationCap />
              <div>
                <strong>2003 – 2026</strong>
                <span>Graduation Years</span>
              </div>
            </div>

            <div className="stat-item">
              <FaGlobe />
              <div>
                <strong>42+</strong>
                <span>Countries Represented</span>
              </div>
            </div>

          </div>
        </div>

        <div className="hero-image">

          <img
            src={Img}
            alt="Canterbury alumni students"
          />

          <div className="hero-image-note">
            Once a Canterburyer,
            <br />
            Always a Canterburyer!
            <span>♡</span>
          </div>

        </div>
      </section>


      {/* =================================
          ALUMNI SERVICES
      ================================== */}
      <section className="alumni-services">

        <div className="section-heading">
          <div className="section-label">
            <span />
            ALUMNI SERVICES
          </div>

          <h2>How We Keep You Connected</h2>

          <p>
            Our alumni network is more than just a group —
            it's a community of support, opportunities and
            shared memories.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={index}>

                <div className={`service-icon ${service.color}`}>
                  <Icon />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button
                  className={`service-arrow ${service.color}`}
                  aria-label={`Explore ${service.title}`}
                  onClick={() => {
                    if (index === 0 || index === 1) {
                      document
                        .getElementById("alumni-directory")
                        ?.scrollIntoView({ behavior: "smooth" });
                    } else if (index === 4) {
                      document
                        .getElementById("alumni-events")
                        ?.scrollIntoView({ behavior: "smooth" });
                    } else {
                      openModal(service.title);
                    }
                  }}
                >
                  <FaArrowRight />
                </button>

              </article>
            );
          })}

        </div>
      </section>


      {/* =================================
          ALUMNI DIRECTORY
      ================================== */}
      <section className="alumni-directory" id="alumni-directory">

        <div className="directory-intro">

          <div className="section-label">
            <span />
            ALUMNI DIRECTORY
          </div>

          <h2>Find & Connect</h2>

          <p>
            Search for fellow alumni, explore their profiles
            and rediscover the bonds that built us.
          </p>

          <div className="directory-note">
            Reunite,
            <br />
            Network,
            <br />
            Grow!
          </div>

        </div>

        <div className="directory-content">

          {/* SEARCH AND FILTERS */}
          <div className="directory-filters">

            <div className="directory-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">Graduation Year</option>
              {[...new Set(alumni.map((person) => person.year))]
                .sort((a, b) => Number(b) - Number(a))
                .map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
            </select>

            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value)}
            >
              <option value="">Profession</option>
              {[...new Set(alumni.map((person) => person.profession))]
                .sort()
                .map((profession) => (
                  <option key={profession} value={profession}>
                    {profession}
                  </option>
                ))}
            </select>

            <button className="directory-search-btn">
              Search
            </button>

          </div>

          {/* ALUMNI CARDS */}
          <div className="directory-grid">

            {filteredAlumni.length > 0 ? (
              filteredAlumni.map((person) => (
                <article className="directory-card" key={person.id}>

                  <div className="directory-card-image">
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                    />

                    <span className={`profession-tag ${person.profession
                      .toLowerCase()
                      .replaceAll(" ", "-")
                      .replaceAll("&", "and")}`}>
                      {person.profession}
                    </span>
                  </div>

                  <div className="directory-card-info">

                    <h3>{person.name}</h3>

                    <span className="alumni-year">
                      Class of {person.year}
                    </span>

                    <p>{person.role}</p>

                    <small>{person.workplace}</small>

                    <button
                      className="view-profile-btn"
                      onClick={() =>
                        openModal(`Connect with ${person.name}`)
                      }
                    >
                      Connect
                      <FaArrowRight />
                    </button>

                  </div>

                </article>
              ))
            ) : (
              <div className="no-alumni">
                <FaSearch />
                <h3>No alumni found</h3>
                <p>
                  Try changing your search or filter options.
                </p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedYear("");
                    setSelectedProfession("");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>

        </div>
      </section>


      {/* =================================
          EVENTS AND SUCCESS STORIES
      ================================== */}
      <section className="alumni-community-sections">

        {/* UPCOMING EVENTS */}
        <div className="events-section" id="alumni-events">

          <div className="section-heading">

            <div className="section-label">
              <span />
              UPCOMING EVENTS
            </div>

            <div className="heading-flex">
              <h2>Reunions, Networking & More</h2>

              
            </div>

            <p>
              Be part of exciting events, reconnect with
              classmates and create new memories.
            </p>

          </div>

          <div className="events-grid">

            {events.map((event) => (
              <article className="event-card" key={event.id}>

                <div className="event-image">

                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                  />

                  <div className="event-date">
                    <span>{event.month}</span>
                    <strong>{event.day}</strong>
                  </div>

                </div>

                <div className="event-info">

                  <h3>{event.title}</h3>

                  <div className="event-meta">
                    <span>
                      <FaMapMarkerAlt />
                      {event.location}
                    </span>

                    <span>
                      <FaClock />
                      {event.time}
                    </span>
                  </div>

                  <button
                    className="event-register-btn"
                    onClick={() =>
                      openModal(`Register for ${event.title}`)
                    }
                  >
                    Register Now
                    <FaArrowRight />
                  </button>

                </div>

              </article>
            ))}

          </div>
        </div>


        {/* SUCCESS STORIES */}
        <div className="stories-section">

          <div className="section-heading">

            <div className="section-label">
              <span />
              ALUMNI SUCCESS STORIES
            </div>

            <div className="heading-flex">
              <h2>Real People. Big Impact.</h2>

              <button
                className="text-link"
                onClick={() => openModal("Alumni Success Stories")}
              >
              Share your Story
                <FaArrowRight />
              </button>
            </div>

            <p>
              Discover how our alumni are making a difference
              in their communities and beyond.
            </p>

          </div>

          <div className="story-card">

            <div className="story-image">
              <img
                src={currentStory.image}
                alt={currentStory.name}
              />
            </div>

            <div className="story-content">

              <FaQuoteLeft className="quote-icon" />

              <blockquote>
                "{currentStory.quote}"
              </blockquote>

              <div className="story-author">
                <strong>{currentStory.name}</strong>

                <span>
                  Class of {currentStory.year}
                  <i />
                  {currentStory.profession}
                </span>
              </div>

            </div>

          </div>

          <div className="story-controls">

            <button
              onClick={prevStory}
              aria-label="Previous story"
            >
              <FaArrowLeft />
            </button>

            <div className="story-dots">
              {stories.map((story, index) => (
                <button
                  key={story.id}
                  aria-label={`Show story ${index + 1}`}
                  className={activeStory === index ? "active" : ""}
                  onClick={() => setActiveStory(index)}
                />
              ))}
            </div>

            <button
              onClick={nextStory}
              aria-label="Next story"
            >
              <FaArrowRight />
            </button>

          </div>

        </div>

      </section>


      {/* =================================
          JOIN ALUMNI COMMUNITY CTA
      ================================== */}
      <section className="alumni-cta">

        <div className="cta-image">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900"
            alt="Friends and alumni celebrating together"
          />
        </div>

        <div className="cta-content">

          <span className="cta-eyebrow">
            JOIN OUR ALUMNI NETWORK
          </span>

          <h2>
            Be Part of the
            <br />
            Canterbury Family
          </h2>

          <p>
            Stay informed, get involved and help shape
            the future of Canterbury Secondary School.
          </p>

          <button
            className="cta-signup-btn"
            onClick={() => openModal("Join Our Alumni Network")}
          >
            Sign Up Now
            <FaArrowRight />
          </button>

        </div>

        <div className="cta-benefits">

          <div>
            <span><FaUsers /></span>
            Network with fellow alumni
          </div>

          <div>
            <span><FaBullhorn /></span>
            Get the latest school updates
          </div>

          <div>
            <span><FaHeart /></span>
            Support and give back
          </div>

          <div>
            <span><FaNetworkWired /></span>
            Access exclusive events and opportunities
          </div>

        </div>

        <div className="cta-note">
          Together
          <br />
          we grow
          <br />
          stronger
          <span>♡</span>
        </div>

      </section>


      {/* =================================
          REGISTRATION MODAL
      ================================== */}
      {showModal && (
        <div
          className="alumni-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="alumni-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            {!successMessage ? (
              <>
                <div className="modal-icon">
                  <FaUserGraduate />
                </div>

                <span className="modal-label">
                  Canterbury ALUMNI
                </span>

                <h2>{modalTitle}</h2>

                <p>
                  Reconnect with your school, meet old
                  classmates and become part of our
                  growing alumni community.
                </p>

                <form onSubmit={handleRegistration}>

                  <label>
                    Full Name
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label>
                    Email Address
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </label>

                  <div className="modal-form-row">

                    <label>
                      Graduation Year
                      <input
                        type="number"
                        placeholder="e.g. 2015"
                        min="1950"
                        max={new Date().getFullYear()}
                        required
                      />
                    </label>

                    <label>
                      Phone Number
                      <input
                        type="tel"
                        placeholder="Phone number"
                      />
                    </label>

                  </div>

                  <label>
                    Current Profession
                    <input
                      type="text"
                      placeholder="What do you do?"
                    />
                  </label>
<textarea placeholder="Leave a message / share your experience"></textarea>
                  <button
                    type="submit"
                    className="modal-submit-btn"
                  >
                    Submit
                    <FaArrowRight />
                  </button>

                </form>
              </>
            ) : (
              <div className="modal-success">

                <FaCheckCircle />

                <h2>Thank You!</h2>

                <p>{successMessage}</p>

                <button
                  className="modal-submit-btn"
                  onClick={closeModal}
                >
                  Close
                </button>

              </div>
            )}

          </div>

        </div>
      )}

    </main>
  );
};

export default Alumni;
