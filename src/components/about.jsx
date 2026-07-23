import displayPicture from '../assets/DP.jpg'
import Reveal from './reveal'

const resumeUrl = 'https://drive.google.com/file/d/1T5DzQ8VRBQSADJ3BoWBwTaFb6H20GvYW/view?usp=sharing'

const About = () => {
  return (
    <section className="content-section" id="about" aria-labelledby="about-title">
      <div className="section-shell about-grid">
        <Reveal className="about-portrait-wrap">
          <div className="about-portrait-frame">
            <img src={displayPicture} alt="Timmy Turner" className="about-portrait" />
            <span className="portrait-corner portrait-corner-one" aria-hidden="true" />
            <span className="portrait-corner portrait-corner-two" aria-hidden="true" />
          </div>
          <div className="portrait-label">
            <span>Based in Nigeria</span>
            <span>GMT +1</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal className="section-kicker">01 / About</Reveal>
          <Reveal as="h2" className="section-title" id="about-title">
            From interface detail to backend logic, I care about the whole product.
          </Reveal>
          <Reveal as="p" className="section-lead">
            My work has grown beyond frontend interfaces. Today I build across web and backend systems, while actively learning how thoughtful product experiences translate to React Native and mobile platforms.
          </Reveal>
          <Reveal as="p" className="body-copy">
            I enjoy translating ambitious ideas into dependable software: shaping the interface, designing the data flow, and connecting the services underneath it. Node.js and Laravel give me the range to build complete products, while my UI background keeps the experience clear and human.
          </Reveal>

          <Reveal className="about-values">
            <span><i className="bx bx-check" aria-hidden="true" /> Product-minded execution</span>
            <span><i className="bx bx-check" aria-hidden="true" /> Maintainable engineering</span>
            <span><i className="bx bx-check" aria-hidden="true" /> Accessible interfaces</span>
            <span><i className="bx bx-check" aria-hidden="true" /> Responsive collaboration</span>
          </Reveal>

          <Reveal>
            <a className="text-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              Read my resume
              <i className="bx bx-up-arrow-alt" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
