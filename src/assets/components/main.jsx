import React from "react";
import banner from "../images/banner.jpg"
import naveen from "../images/naveen.jpg"
import mediplus from "../images/mediplus.png"
import tourimage from "../images/tourimage.jpg"
import techimage from "../images/techimage.jpg"



function Main() {
    return (
        <>
            <main class="main">

                {/* <!-- Hero Section --> */}
                <section id="hero" class="hero section dark-background">

                    <img src={banner} alt="" data-aos="fade-in" class="" />

                    <div class="container" data-aos="fade-up" data-aos-delay="100">
                        <h2>Naveen Goswami</h2>
                        <p>I'm <span class="typed" data-typed-items="Designer, Developer, Freelancer, Photographer">Frontend Devloper</span><span class="typed-cursor typed-cursor--blink" aria-hidden="true"></span><span class="typed-cursor typed-cursor--blink" aria-hidden="true"></span></p>
                    </div>

                </section>
                {/* <!-- /Hero Section --> */}

                {/* <!-- About Section --> */}
                <section id="about" class="about section" style={{ padding: "70px 0px" }}>

                    {/* <!-- Section Title --> */}
                    <div class="container section-title" data-aos="fade-up">
                        <h2>About</h2>
                        <p>I’m a passionate Frontend Developer with a strong focus on creating responsive, user-friendly, and visually appealing web applications.</p>
                    </div>
                    {/* <!-- End Section Title --> */}

                    <div class="container" data-aos="fade-up" data-aos-delay="100">

                        <div class="row gy-4 justify-content-center">
                            <div class="col-lg-4">
                                <img src={naveen} class="img-fluid" alt="" />
                            </div>
                            <div class="col-lg-8 content">
                                <h2>UI/UX Designer &amp; Web Developer.</h2>
                                <p class="fst-italic py-3">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                                    magna aliqua.
                                </p>
                                <div class="row">
                                    <div class="col-lg-6">
                                        <ul>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Birthday:</strong> <span>10 December 2004</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Website:</strong> <span>www.example.com</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Phone:</strong> <span>+91 6375554625</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>City:</strong> <span>Jaipur,Rajasthan</span></li>
                                        </ul>
                                    </div>
                                    <div class="col-lg-6">
                                        <ul>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Age:</strong> <span>20</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Degree:</strong> <span>Persuing Btech</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Email:</strong> <span>naveengoswami309@gmail.com</span></li>
                                            <li><i class="fa-solid fa-chevron-right"></i> <strong>Freelance:</strong> <span>Available</span></li>
                                        </ul>
                                    </div>
                                </div>
                                <p class="py-3">
                                    I specialize in turning ideas into interactive digital experiences using HTML, CSS, JavaScript, and modern frameworks like React.
                                    With a keen eye for design and detail, I strive to build interfaces that not only look good but also deliver smooth and efficient performance. My goal is to bridge the gap between design and functionality, ensuring every project provides value to its users.
                                </p>
                            </div>
                        </div>

                    </div>

                </section>
                {/* <!-- /About Section --> */}

                {/* <!-- Stats Section --> */}

                {/* <!-- /Stats Section --> */}

                {/* <!-- Skills Section --> */}
                <section id="skills" class="skills section light-background">

                    {/* <!-- Section Title --> */}
                    <div class="container section-title" data-aos="fade-up">
                        <h2>Skills</h2>
                        <p>Proficient in modern frontend technologies including HTML, CSS, JavaScript, and React. Skilled in building responsive layouts, dynamic user interfaces, and interactive web applications. Experienced with version control (Git), API integration, and optimizing websites for performance and accessibility.</p>
                    </div>
                    {/* <!-- End Section Title --> */}

                    <div class="container" data-aos="fade-up" data-aos-delay="100">

                        <div class="row skills-content skills-animation">

                            <div class="col-lg-6">

                                <div class="progress">
                                    <span class="skill"><span>HTML</span> <i class="val">95%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "95%" }} class="progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                                <div class="progress">
                                    <span class="skill"><span>CSS</span> <i class="val">90%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "90%" }} class="progress-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                                <div class="progress">
                                    <span class="skill"><span>JavaScript</span> <i class="val">75%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "75%" }} class="progress-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                            </div>

                            <div class="col-lg-6">

                                <div class="progress">
                                    <span class="skill"><span>Tailwind</span> <i class="val">80%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "80%" }} class="progress-bar" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                                <div class="progress">
                                    <span class="skill"><span>Git & GitHub</span> <i class="val">80%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "80%" }} class="progress-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                                <div class="progress">
                                    <span class="skill"><span>React.Js</span> <i class="val">70%</i></span>
                                    <div class="progress-bar-wrap">
                                        <div style={{ width: "70%" }} class="progress-bar" role="progressbar" aria-valuenow="55" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                {/* <!-- End Skills Item --> */}

                            </div>

                        </div>

                    </div>

                </section>
                {/* <!-- /Skills Section --> */}

                {/* <!-- Resume Section --> */}
                <section id="resume" style={{ padding: "100px 0px" }} class="resume section">

                    {/* <!-- Section Title --> */}
                    <div class="container section-title" data-aos="fade-up">
                        <h2>Resume</h2>
                        <p>Motivated and quick learner with a strong foundation in web development. Eager to contribute technical expertise and problem-solving skills to a dynamic team.</p>
                    </div>
                    {/* <!-- End Section Title --> */}

                    <div class="container">

                        <div class="row">

                            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="100">
                                <h3 class="resume-title">Summary</h3>

                                <div class="resume-item pb-0">
                                    <h4>Naveen Goswami</h4>
                                    <p><em>Experienced Frontend Developer with 2 years of expertise in modern web technologies. Skilled in React, JavaScript, and responsive design to deliver high-quality digital experiences.</em></p>
                                    <ul>
                                        <li>Jaipur, Rajasthan</li>
                                        <li>+91 6375554625</li>
                                        <li>naveengoswami309@gmail.com</li>
                                    </ul>
                                </div>
                                {/* <!-- Edn Resume Item --> */}

                                <h3 class="resume-title">Education</h3>
                                <div class="resume-item">
                                    <h4>Secondary Education   &amp;  Board of Secondary Education</h4>
                                    <h5>Year - 2020</h5>
                                    <p><em></em></p>


                                    <h4>Sr. Secondary Education &amp; Board of Secondary Education</h4>
                                    <h5>Year - 2022</h5>
                                </div>
                                {/* <!-- Edn Resume Item --> */}

                                <div class="resume-item">
                                    <h4>Bachelor of Technology in Computer Science. </h4>
                                    <h5>2023 – Currently Pursuing</h5>
                                    <p><em>Shree Balaji College Of Engineering & Technology , Jaipur</em></p>
                                    <p>Bachelor of Technology (B.Tech) graduate with a strong foundation in engineering principles and problem-solving skills. Dedicated to applying technical knowledge in real-world applications and continuous learning.</p>
                                </div>
                                {/* <!-- Edn Resume Item --> */}

                            </div>

                            <div class="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                                <h3 class="resume-title">Professional Experience</h3>
                                <div class="resume-item">
                                    <h4>JDB Infotech Jaipur</h4>
                                    <h5>  Feb.  2025 – till now.</h5>
                                    <p><em>Jaipur,Rajasthan </em></p>
                                    <ul>
                                        <li>Designed and developed dynamic and responsive web applications using JavaScript (ES6+).</li>
                                        <li>Collaborated with cross-functional teams including backend developers and UI/UX designers in
                                            GitHub environment.     </li>
                                        <li>Styled applications using CSS3 and Bootstrap.</li>

                                    </ul>
                                </div>
                                {/* <!-- Edn Resume Item --> */}

                                <div class="resume-item">
                                    <h4>Techbeeps Services</h4>
                                    <h5>January 2024 – December 2024 </h5>
                                    <p><em>Jaipur,Rajasthan</em></p>
                                    <ul>
                                        <li>TechBeeps is a modern development company specializing in frontend development.</li>
                                        <li>We design and build interactive, responsive, and scalable user interfaces with clean code and pixel
                                            perfect precision. </li>
                                        <li>Our expertise includes HTML, CSS, JavaScript, and modern frameworks like React and Angular,
                                            ensuring seamless performance, strong branding, and exceptional digital experiences for clients.</li>

                                    </ul>
                                </div>
                                {/* <!-- Edn Resume Item --> */}

                            </div>

                        </div>

                    </div>

                </section>
                {/* <!-- /Resume Section --> */}

                {/* <!-- Portfolio Section --> */}
                <section id="portfolio" className="portfolio section light-background">
                    <div style={{marginBottom:"40px"}} className="container section-title" data-aos="fade-up">
                        <h2>Portfolio</h2>
                       
                    </div>

                    <div className="container">
                        <div className="row gy-4">

                            {/* Health Project */}
                            <div className="col-lg-4 col-md-6">
                                <div className="portfolio-card">
                                    <img src={mediplus} alt="Health Project" className="card-img" />
                                    <div className="card-content">
                                        <h4>Health Project</h4>
                                        <p>
                                            A modern healthcare management web app built with React and Node.js. Users can book appointments, manage medical records, and access hospital services online.
                                        </p>
                                        <a href="https://healthwealth2.netlify.app/" target="_blank" rel="noopener noreferrer" className="card-link">
                                            View Project
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Product 1 */}
                            <div className="col-lg-4 col-md-6">
                                <div className="portfolio-card">
                                    <img src={tourimage} alt="Product 1" className="card-img" />
                                    <div className="card-content">
                                        <h4>GoodLuck Tour AdminPanel</h4>
                                        <p>A comprehensive Tour & Travel web application designed to help users explore and book their dream vacations effortlessly. The platform showcases popular destinations and sightseeing tours with a user-friendly interface. Users can search, compare.</p>
                                        <a href="https://admin.goodlucktour.com/" target="_blank" rel="noopener noreferrer" className="card-link">
                                            View Project
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Branding 1 */}
                            <div className="col-lg-4 col-md-6">
                                <div className="portfolio-card">
                                    <img src={techimage} alt="Branding 1" className="card-img" />
                                    <div className="card-content">
                                        <h4>Tech</h4>
                                        <p>A modern technology-focused website that provides the latest updates, articles, tutorials, and product reviews. It is designed with a clean, responsive layout, enabling users to easily navigate through tech news, explore innovative solutions</p>
                                        <a href="https://jdbinfotech.co.in/" target="_blank" rel="noopener noreferrer" className="card-link">
                                            View Project
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>


                {/* <!-- /Portfolio Section --> */}

                {/* <!-- Services Section --> */}
                <section id="services" class="services section">

                    {/* <!-- Section Title --> */}
                    <div class="container section-title" data-aos="fade-up">
                        <h2>Services</h2>
                        <p>Offering a range of frontend development services including responsive web design, interactive UI/UX, modern JavaScript frameworks like React, and seamless integration with backend APIs. I focus on creating visually appealing, user-friendly, and performance-optimized websites that enhance user engagement and deliver a smooth digital experience</p>
                    </div>
                    {/* <!-- End Section Title --> */}

                    <div class="container">

                        <div class="row gy-4">

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="100">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">Website Development</a></h4>
                                    <p class="description">I build responsive, fast, and SEO-friendly websites that provide seamless performance and help businesses grow online.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="200">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">UI/UX Design</a></h4>
                                    <p class="description">I design clean, modern, and user-friendly interfaces that enhance user experience and make websites more engaging.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="300">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">Frontend Development</a></h4>
                                    <p class="description">I create responsive, interactive, and visually appealing interfaces using modern web technologies for a seamless user experience.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="400">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">App Design</a></h4>
                                    <p class="description">I design intuitive, engaging, and user-friendly mobile app interfaces that deliver smooth experiences across all devices.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="500">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">Website Optimization</a></h4>
                                    <p class="description">I improve website speed, performance, and SEO ranking to deliver faster loading, smoother browsing, and better user experience.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                            <div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="600">
                                <div class="icon flex-shrink-0"><i class="fa-solid fa-sitemap"></i></div>
                                <div>
                                    <h4 class="title"><a href="service-details.html" class="stretched-link">Responsive Design</a></h4>
                                    <p class="description">I create modern, mobile-first, and adaptive layouts that ensure websites look perfect and function smoothly on all devices.</p>
                                </div>
                            </div>
                            {/* <!-- End Service Item --> */}

                        </div>

                    </div>

                </section>
                {/* <!-- /Services Section --> */}


                {/* <!-- Contact Section --> */}
                <section id="contact" class="contact section">

                    {/* <!-- Section Title --> */}
                    <div class="container section-title" data-aos="fade-up">
                        <h2>Contact</h2>
                        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
                    </div>
                    {/* <!-- End Section Title --> */}

                    <div class="container" data-aos="fade-up" data-aos-delay="100">

                        <div class="row gy-4">

                            <div style={{marginTop:"124px"}} class="col-lg-5">

                                <div class="info-wrap">
                                    <div class="info-item d-flex" data-aos="fade-up" data-aos-delay="200">
                                        <i class="fa-solid fa-location-dot"></i>
                                        <div>
                                            <h3>Address</h3>
                                            <p>Plot No. 8 , Patel Nagar, Jhotwara , Jaipur</p>
                                        </div>
                                    </div>
                                    {/* <!-- End Info Item --> */}

                                    <div class="info-item d-flex" data-aos="fade-up" data-aos-delay="300">
                                        <i class="fa-solid fa-phone"></i>
                                        <div>
                                            <h3>Call Us</h3>
                                            <p>6375554625</p>
                                        </div>
                                    </div>
                                    {/* <!-- End Info Item --> */}

                                    <div class="info-item d-flex" data-aos="fade-up" data-aos-delay="400">
                                        <i class="fa-solid fa-envelope"></i>
                                        <div>
                                            <h3>Email Us</h3>
                                            <p>naveengoswami309@gmail.com</p>
                                        </div>
                                    </div>
                                    {/* <!-- End Info Item --> */}

                                    {/* <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus" frameborder="0" style="border:0; width: 100%; height: 270px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
                                </div>
                            </div>

                            <div class="col-lg-7">
                                <form action="forms/contact.php" method="post" class="php-email-form" data-aos="fade-up" data-aos-delay="200">
                                    <div class="row gy-4">

                                        <div class="col-md-6">
                                            <label for="name-field" class="pb-2">Your Name</label>
                                            <input type="text" name="name" id="name-field" class="form-control" required="" />
                                        </div>

                                        <div class="col-md-6">
                                            <label for="email-field" class="pb-2">Your Email</label>
                                            <input type="email" class="form-control" name="email" id="email-field" required="" />
                                        </div>

                                        <div class="col-md-12">
                                            <label for="subject-field" class="pb-2">Subject</label>
                                            <input type="text" class="form-control" name="subject" id="subject-field" required="" />
                                        </div>

                                        <div class="col-md-12">
                                            <label for="message-field" class="pb-2">Message</label>
                                            <textarea class="form-control" name="message" rows="10" id="message-field" required=""></textarea>
                                        </div>

                                        <div class="col-md-12 text-center">
                                            <div class="loading">Loading</div>
                                            <div class="error-message"></div>
                                            <div class="sent-message">Your message has been sent. Thank you!</div>

                                            <button type="submit">Send Message</button>
                                        </div>

                                    </div>
                                </form>
                            </div>
                            {/* <!-- End Contact Form --> */}

                        </div>

                    </div>

                </section>
                {/* <!-- /Contact Section --> */}

            </main>

        </>
    )

}

export { Main }