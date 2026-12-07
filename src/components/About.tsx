const About = () => {
  return (
    <>
      <section className="intro section-wrap" id="about">
        <div className="section-kicker">
          <span>01</span> / A LITTLE ABOUT ME
        </div>
        <div className="intro-content">
          <h2>
            Good software is more than code. It's{" "}
            <span className="muted">
              clarity, craft, and a little bit of curiosity.
            </span>
          </h2>
          <div className="intro-bottom">
            <p>
              I'm a Software Engineering graduate with 2+ years of hands-on
              experience across web and mobile applications, CRM/ERP systems and
              backend development. I enjoy understanding the problem beneath the
              brief — then building a solution that feels simple to use and
              solid under the hood.
            </p>
            <div className="stat-block">
              <strong>
                2<span>+</span>
              </strong>
              <small>
                YEARS BUILDING
                <br />
                DIGITAL PRODUCTS
              </small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
