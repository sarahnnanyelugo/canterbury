import React, { useEffect } from "react";
import "./our-words.scss";
export const OurWords = () => {
  const count = 6; // Define count to prevent errors
  const modelData = [
    {
      modelName: "Commitment",
      description:
        "At Canterbury, We believe that success is born out of unwavering dedication and commitment.",
    },
    {
      modelName: "Intergrity",
      description: "At Canterbury International Secondary School, integrity is the foundation of everything we do.",
    },
    {
      modelName: "Excellence",
      description:
        "Excellence is not an act but a habit at Canterbury International Secondary School. ",
    },
    {
      modelName: "Impact",
      description:
        "Education at Canterbury is not just about knowledge—it's about transformation",
    },
    {
      modelName: "Teamwork",
      description:
        "At Canterbury, we achieve more when we work together.",
    },
    {
      modelName: "Excellence",
      description:
        "Excellence is not an act but a habit at Canterbury International Secondary School. ",
    },
  ];
  // console.log(modelData);

  useEffect(() => {
    document.documentElement.style.setProperty("--count", count);
  }, [count]);
  return (
    <>
      {" "}
      <div className="mission-words d-md-flex col-md-12">
        <div className="col-md-7">
          <div className="void" id="void">
            <div className="crop">
              <ul id="card-list">
                {modelData.map((model, index) => (
                  <li key={index}>
                    <div className="card">
                      <span className="model-name">
                        <h5>{model.modelName}</h5>
                      </span>
                      <span>
                        <p>{model.description}</p>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="last-circle"></div>
              <div className="second-circle"></div>
            </div>
            <div className="mask"></div>
            <div className="center-circle">
              <h3>
                Our Core <br />
                VALUES
              </h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 honour-div">
          {/* <img src={Honour} width="100%" /> */}
        </div>
      </div>
    </>
  );
};
