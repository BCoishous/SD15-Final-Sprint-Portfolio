import profileImg from "../assets/profile.jpg";
import synthImg from "../assets/synth.png";

export default function ProfileCard() {
  return (
    <div className="card">
      <div className="header">
        <img src={profileImg} className="avatar" />
        <div className="header-right">
          <p className="subtitle">
            I'm Brandon Coish, a second-semester Software Development student at
            Keyin College with hands-on experience in HTML, CSS, JavaScript, and
            React. I'm actively building my full-stack development capabilities
            and eager to apply these skills in real-world projects.
          </p>
          <div className="tags">
            <span>Music</span>
            <span>Fitness</span>
            <span>Coding</span>
          </div>
        </div>
      </div>
      <div className="bio">
        <p>
          As a career transitioner entering the technology field, I bring fresh
          perspectives paired with proven problem-solving abilities. My
          background as an Automotive Technician developed my expertise in
          diagnosing complex systems, implementing solutions under pressure, and
          maintaining critical infrastructure—skills that translate directly to
          technology roles. Working with increasingly sophisticated automotive
          systems sparked my fascination with how technology drives innovation
          at scale. I'm now eager to apply my systematic approach to
          troubleshooting, my hands-on learning style, and my passion for
          building and optimizing systems to contribute meaningfully in the tech
          industry.
        </p>
      </div>

      <div className="socials"></div>

      <div className="details">
        <span>Age: 33</span>
        <span>🇨🇦 Canada</span>
        <span>709‑XXX‑XXXX</span>
      </div>

      <div className="project">
        <img src={synthImg} className="synth" />
        <p className="synthdescrip">
          UnoSynth is my latest passion project—a no-frills monophonic
          synthesizer that anyone can enjoy right in their browser. Craft your
          own sonic textures from scratch, or start with one of my presets and
          tweak it to your liking.
          <br />
          <br />
          Pro tip: your standard computer keyboard doubles as a MIDI controller,
          so you can start playing immediately.
        </p>
      </div>
    </div>
  );
}
