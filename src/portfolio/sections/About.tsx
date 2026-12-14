export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="reveal">
          <p className="kicker">
            {"01 / About me"}
          </p>
          <h2 className="title">
            {"Engineer by craft, "}
            <span className="accent">
              {"owner by habit."}
            </span>
          </h2>
          <p className="paragraph">
            {"I've spent 11+ years building and running production software at Amazon, Tesla, Intel, Western Digital and Infosys. I'm at home anywhere in the stack, from React front ends and Java or .NET services to AWS infrastructure and data pipelines. I like owning a system from the first design doc all the way through launch and on-call."}
          </p>
          <p className="paragraph">
            {"At AWS I lead projects on Partner Central, where 180K+ partners manage how they sell with AWS. Before that, I led a team of five on Tesla's HR software, automated compiler bug-hunting at Intel, led a team of eight on self-service analytics at Western Digital, and began as a UI engineer on India's GST tax platform."}
          </p>
          <p className="paragraph">
            {"Teams usually bring me in to make slow things fast, make fragile systems reliable, and help people ship. As an AI Ambassador at Amazon, I've also helped a 450-engineer organization adopt AI-assisted engineering."}
          </p>
        </div>
        <aside className="about-side reveal" aria-label="Career highlights">
          <div className="metric">
            <span className="metric-number">
              {"11+"}
            </span>
            <span className="metric-label">
              {"Years building and running production software"}
            </span>
          </div>
          <div className="metric">
            <span className="metric-number">
              {"$2.5B"}
            </span>
            <span className="metric-label">
              {"Projected revenue from the AWS partner account-matching program I took from concept to pilot"}
            </span>
          </div>
          <div className="metric">
            <span className="metric-number">
              {"180K+"}
            </span>
            <span className="metric-label">
              {"AWS partners use the platform I lead engineering on"}
            </span>
          </div>
          <div className="callout">
            <strong>
              {"Beyond the code:"}
            </strong>
            {" Led teams of 5 to 8 engineers across projects at Amazon, Tesla and Western Digital, plus a 10-engineer project at AWS. Won Amazon's GenAI Hackathon and Tesla's Lead with Purpose Award, and serve as an AI Ambassador at Amazon. M.S. in Computer and Information Science, FIU."}
          </div>
        </aside>
      </div>
    </section>
  )
}
