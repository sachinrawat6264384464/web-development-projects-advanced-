import { useEffect, useRef } from "react";

export default function IntroSection() {
  const gridRef = useRef(null);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            node.classList.add("cards-in-view");
          } else {
            node.classList.remove("cards-in-view");
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="intro-section" id="about">
      <div className="intro-overlay"></div>

      <div className="intro-inner">
        <div className="intro-card">
          <h2 className="intro-title">What is Prayatna 3.0?</h2>

          <p>
            Acropolis Institute of Technology and Research proudly announces the
            return of Prayatna, our signature nationwide hackathon, organized by
            the AITR ACM and AITR ACM-W student chapters. Building on the
            unparalleled success of its inaugural edition, Prayatna 3.0 promises
            to be bigger, bolder, and more transformative, inviting tech
            enthusiasts from every corner of the country to join this thrilling
            journey of innovation. This edition raises the bar with an enhanced structure, fresh and exciting challenges, and unparalleled resources to empower participants. Prayatna 3.0 is a space where your ideas turn into solutions, teamwork sparks innovation, and real change begins.
          </p>
          
          <p>
            Step into a realm of limitless possibilities. Test your boundaries,
            collaborate with the brightest minds, and craft solutions that make
            a difference. Prayatna 3.0 is not just about coding, it is about
            building the future, one idea at a time. This 36-hour hackathon will
            challenge you to innovate, solve, and push the boundaries of what is
            possible. Join us, and be part of a legacy that transforms
            creativity into impact and dreams into reality. The future starts
            here.
          </p>
        </div>

        <section className="three-box-section">
          <div className="info-grid cards-animate" ref={gridRef}>
            <div className="info-card">
              <h2 className="info-card-title">
                Acropolis Institute of Technology & Research
              </h2>
              <p>
                Acropolis Institute of Technology and Research is a private
                engineering college located in Indore, Madhya Pradesh, India. It
                was established in 2005. Acropolis Institute of Technology and
                Research offers bachelor's and master's degrees in engineering
                as well as master's degrees in computing and management. It also
                provides online course facilities to its students. The college
                is affiliated to Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)
                for BTech, BE, Diploma, ME, B Pharm and M Pharm courses and Devi
                Ahilya Vishwavidyalaya (DAVV) for Master of Computer Application
                (MCA), BCA, BBA, BCom, BSc, BA and Master of Business
                Administration (MBA) courses.
              </p>
            </div>

            <div className="info-card">
              <h2 className="info-card-title">CSE Department</h2>
              <p>
                The Computer Science and Engineering Department at Acropolis
                Institute of Technology and Research, Indore, established in
                2005, is committed to shaping future-ready professionals through
                quality education, hands-on learning, and innovation.
              </p>
              <p>
                With advanced labs and expertise in technologies like AI, ML,
                AWS, and Data Science, the department bridges the gap between
                academics and industry. Collaborations with leading
                organizations such as ACM, CSI, AWS, and Microsoft provide
                students with global opportunities and real-world exposure.
              </p>
              <p>
                Driven by its vision to create ethical, skilled, and innovative
                leaders, the department, along with AITR ACM, inspires students
                to excel, lead, and contribute meaningfully to the evolving tech
                landscape.
              </p>
            </div>

            <div className="info-card">
              <h2 className="info-card-title">
                AITR-ACM, ACM-W & ACM-SIGAI Student Chapter
              </h2>
              <p>
                The AITR ACM and ACM-W Student Chapter at Acropolis Institute of
                Technology and Research, Indore, is a vibrant community of
                students passionate about technology and innovation. We organize
                workshops, hands-on sessions, and technical events to help
                students learn new skills, explore emerging technologies, and
                stay updated with industry trends.
              </p>
              <p>
                Focused on teamwork, creativity, and skill development, AITR ACM
                provides a platform for students to connect, collaborate, and
                grow. The chapter creates an inclusive environment where members
                can enhance their knowledge and prepare for successful careers
                in the tech industry.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
