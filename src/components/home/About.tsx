export function About() {
  return (
    <section className="about" id="about">
      <div className="shell aboutGrid">
        <div data-reveal="left">
          <p className="eyebrow">Why DaraSoft</p>
          <h2>
            A small enough team to stay close. Broad enough to ship the whole
            product.
          </h2>
          <p className="aboutCopy">
            You should not need five vendors to get one digital product working.
            We keep strategy, product design, development, QA, AI and
            infrastructure in the same conversation.
          </p>
        </div>
        <div className="aboutList" data-reveal="right">
          <div className="aboutItem">
            <span>01</span>
            <p>
              Direct collaboration with the people designing and building the
              product.
            </p>
          </div>
          <div className="aboutItem">
            <span>02</span>
            <p>
              Technology choices shaped by the business problem, not by trend
              chasing.
            </p>
          </div>
          <div className="aboutItem">
            <span>03</span>
            <p>
              UI/UX treated as part of product engineering, not decoration added
              at the end.
            </p>
          </div>
          <div className="aboutItem">
            <span>04</span>
            <p>
              Support beyond launch when the product needs to evolve with the
              business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
