import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>

<div className="ieee-header">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-8 text-white text-start">
          <h1>𝑰𝑬𝑬𝑬 𝑪𝑶𝑴𝑺𝑶𝑪</h1>
          <h3>𝕀𝔼𝔼𝔼 𝕊𝕥𝕦𝕕𝕖𝕟𝕥 𝔹𝕣𝕒𝕟𝕔𝕙 𝕠𝕗 𝕂𝕠𝕟𝕘𝕦 𝔼𝕟𝕘𝕚𝕟𝕖𝕖𝕣𝕚𝕟𝕘 ℂ𝕠𝕝𝕝𝕖𝕘𝕖</h3>
        </div>
        <div className="col-md-4 d-none d-md-block">
          <img src="/assets/LOGOW.png" alt="IEEE Logo" className="img-fluid ieee-logo float-right-logo" style={{maxWidth: '220px'}} />
        </div>
      </div>
    </div>
</div>

<nav className="navbar navbar-expand-md navbar-light bg-white shadow-sm sticky-top">
  <div className="container">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <a className="nav-link active text-black" aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link text-black" href="#">Membership</a>
        </li>
        <li className="nav-item">
          <a className="nav-link text-black" href="contact.html">Our Team</a>
        </li>
        <li className="nav-item">
          <a className="nav-link text-black" href="home.html">Events</a>
        </li>
        <li className="nav-item">
          <a className="nav-link text-black" href="#">Contact Us</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

<div className="container py-4">
  <div className="row">

    <div className="col-lg-4">
      <h2 className="mb-3 text-start" style={{color: '#007b7b'}}>𝑬𝒗𝒆𝒏𝒕𝒔</h2>
      <ul className="nav nav-tabs mb-3" id="eventTabs" role="tablist">
        <li className="nav-item" role="presentation">
          <button className="nav-link active text-black" id="upcoming-tab" data-bs-toggle="tab" data-bs-target="#upcoming" type="button" role="tab" aria-controls="upcoming" aria-selected="true">Upcoming</button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-black" id="completed-tab" data-bs-toggle="tab" data-bs-target="#completed" type="button" role="tab" aria-controls="completed" aria-selected="false">Completed</button>
        </li>
      </ul>
      <div className="tab-content" id="eventTabsContent">
        <div className="tab-pane fade show active" id="upcoming" role="tabpanel" aria-labelledby="upcoming-tab">
          <div id="upcomingCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="card event-card">
                  <img src="/assets/BRO Pratjiyogitha.jpg" className="card-img-top event-img" alt="Event: Prathiyogitha Vol 2" />
                  <div className="card-body">
                    <h5 className="card-title">Prathiyogitha Vol 2</h5>
                    <p><strong>Date:</strong> January 23, 2026<br /><strong>Time:</strong> 10AM - 4PM</p>
                    <a href="events.html" className="btn btn-primary w-100">Register</a>
                  </div>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#upcomingCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#upcomingCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        <div className="tab-pane fade" id="completed" role="tabpanel" aria-labelledby="completed-tab">
          <div id="completedCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="card event-card">
                  <img src="/assets/5.png" className="card-img-top event-img" alt="Completed Event: Prathiyogitha 2K25" />
                  <div className="card-body">
                    <h5 className="card-title">Prathiyogitha 2K25</h5>
                    <p><strong>Date:</strong> April 11 & 12, 2025<br /><strong>Time:</strong> 11AM - 5PM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="card event-card">
                  <img src="/assets/7.png" className="card-img-top event-img" alt="Completed Event: Prathiyogitha Software Hackthon" />
                  <div className="card-body">
                    <h5 className="card-title">Prathiyogitha Software Hackthon</h5>
                    <p><strong>Date:</strong> April 11 & 12, 2025<br /><strong>Time:</strong> 9AM - 9AM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="card event-card">
                  <img src="/assets/EVE2.jpg" className="card-img-top event-img" alt="Impulzi" />
                  <div className="card-body">
                    <h5 className="card-title">Impulzi</h5>
                    <p><strong>Date:</strong> October 23, 2024<br /><strong>Time:</strong> 9AM - 3:30PM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="card event-card">
                  <img src="/assets/EVE5.jpg" className="card-img-top event-img" alt="Completed Event: Prathiyogitha Software Hackthon" />
                  <div className="card-body">
                    <h5 className="card-title">MATLAB Communication System Design Toolbox Workshop</h5>
                    <p><strong>Date:</strong> September 18 2024<br /><strong>Time:</strong> 1:30PM - 4:30PM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="card event-card">
                  <img src="/assets/EVE4.jpg" className="card-img-top event-img" alt="Completed Event: Techy Graphy" />
                  <div className="card-body">
                    <h5 className="card-title">Techy Graphy</h5>
                    <p><strong>Date:</strong> September 04, 2024<br /><strong>Time:</strong> 2PM - 4AM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="card event-card">
                  <img src="/assets/EVE1.jpg" className="card-img-top event-img" alt="Completed Event: Impulzi" />
                  <div className="card-body">
                    <h5 className="card-title">Impulzi</h5>
                    <p><strong>Date:</strong> March 13 2024<br /><strong>Time:</strong> 9AM - 3:30PM</p>
                    <a className="btn btn-secondary w-100">Closed</a>
                  </div>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#completedCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#completedCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div className="col-lg-8">
  <h2 className="mb-3 text-start" style={{color: '#007b7b'}}>𝑮𝒂𝒍𝒍𝒆𝒓𝒚 𝑷𝒐𝒊𝒏𝒕</h2>

  <div id="galleryCarousel" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">

      <div className="carousel-item active">
        <img src="/assets/KEC1.jpg" className="d-block w-100 gallery-img" alt="Campus view 1" />
      </div>

      <div className="carousel-item">
        <img src="/assets/Kongu.JPG" className="d-block w-100 gallery-img" alt="Campus view 2" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC4.jpg" className="d-block w-100 gallery-img" alt="Campus view 3" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC5.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC6.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC7.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC8.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC9.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <div className="carousel-item">
        <img src="/assets/KEC10.jpg" className="d-block w-100 gallery-img" alt="Campus view 4" />
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#galleryCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#galleryCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
    </div>
  </div>
</div>

  </div>
</div>

<div className="container py-5">
  <div className="row align-items-center mb-5">
    <div className="col-md-6 d-flex justify-content-center mb-4 mb-md-0">
      <img src="/assets/KECG.png" alt="KEC Globe" className="img-fluid w-100" style={{maxWidth: '400px', objectFit: 'contain'}} />
    </div>

    <div className="col-md-6">
        <h4 className="about-institution-heading">𝑨𝒃𝒐𝒖𝒕 𝑰𝒏𝒔𝒕𝒊𝒕𝒖𝒕𝒊𝒐𝒏</h4>
        <p style={{textAlign: 'justify'}}>
          Kongu Engineering College, one of the foremost multi professional research-led Institutions is internationally a recognized leader in professional and career-oriented education. It provides an integral, inter-disciplinary education - a unique intersection between theory and practice, passion and reason. The College offers courses of study that are on the frontiers of knowledge, and it connects the spiritual and practical dimensions of intellectual life, in a stimulating environment that fosters rigorous scholarship and supportive community. This Institute is a great possession of the committed Trust called 'The Kongu Vellalar Institute of Technology Trust' in Erode District, Tamil Nadu. The noble Trust has taken the institute to greater heights since its inception in 1983 and has established the college as a forum for imparting value-based education for men and women.
        </p>
    </div>
  </div>

  <div className="row align-items-center">
    <div className="col-md-6 pe-4">
      <h4 style={{color: '#007b7b'}}>𝑨𝒃𝒐𝒖𝒕 𝑲𝑬𝑪 𝑰𝑬𝑬𝑬 𝑪𝒐𝒎𝒎𝒖𝒏𝒊𝒄𝒂𝒕𝒊𝒐𝒏 𝑺𝒐𝒄𝒊𝒆𝒕𝒚</h4>
      <p style={{textAlign: 'justify'}}>
        The IEEE Communications Society (ComSoc) at Kongu Engineering College operates under the KEC IEEE Student Branch, committed to promoting innovation and excellence in communication and networking technologies. As part of the globally recognized IEEE ComSoc, we offer a platform for students to explore and engage in emerging areas such as 5G, IoT, AI-driven communication systems, wireless networks, network security, and more.

Our society encourages hands-on learning, research, and collaboration through workshops, technical talks, student-led projects, and participation in IEEE conferences. Members gain exposure to real-world challenges and cutting-edge solutions, building both technical and leadership skills.

IEEE ComSoc at KEC empowers students to become future-ready professionals and innovators in the fast-evolving world of communication technology.</p>
    </div>

    <div className="col-md-6 ps-4">
      <div id="collegeCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="500">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/assets/SL2.png" className="d-block w-100 img-fluid" alt="COMSOC LOGO" style={{maxHeight: '370px', objectFit: 'cover'}} />
          </div>
          <div className="carousel-item">
            <img src="/assets/SL1.png" className="d-block w-100 img-fluid" alt="IEEE LOGO" style={{maxHeight: '370px', objectFit: 'cover'}} />
          </div>
          <div className="carousel-item">
            <img src="/assets/SL3.jpg" className="d-block w-100 img-fluid" alt="SOCIETY DATA" style={{maxHeight: '370px', objectFit: 'cover'}} />
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="text-center mt-5">
  <h2 className="membership-heading">𝑀𝑒𝑚𝑏𝑒𝑟𝑠ℎ𝑖𝑝</h2>
  <h5 className="membership-subheading">𝐴𝑟𝑒 𝑦𝑜𝑢 𝑙𝑜𝑜𝑘𝑖𝑛𝑔 𝑓𝑜𝑟 𝑎 𝑐ℎ𝑎𝑛𝑔𝑒? 𝐺𝑒𝑡 𝑟𝑒𝑎𝑑𝑦 𝑡𝑜 𝑡𝑎𝑘𝑒 𝑎 𝑠𝑡𝑒𝑝 𝑡𝑜𝑤𝑎𝑟𝑑𝑠 𝑦𝑜𝑢𝑟 𝑏𝑟𝑖𝑔ℎ𝑡 𝑓𝑢𝑡𝑢𝑟𝑒</h5>
</div>


<div className="container my-5">
  <form>
    <div className="mb-3">
      <label for="fullName" className="form-label">Full Name</label>
      <input type="text" className="form-control" id="fullName" placeholder="Please enter your name" required />
    </div>
    <div className="mb-3">
      <label for="rollNumber" className="form-label">Roll Number</label>
      <input type="text" className="form-control" id="rollNumber" placeholder="Please enter your roll number" required />
    </div>
    <div className="mb-3">
      <label for="email" className="form-label">Email</label>
      <input type="email" className="form-control" id="email" placeholder="Please enter your mail id" required />
    </div>
    <div className="mb-3">
      <label for="department" className="form-label">Department</label>
      <select id="department" className="form-select" required>
        <option selected disabled value="">Select your department</option>
        <option value="cse">Computer Science and Engineering</option>
        <option value="ece">Electronics and Communication Engineering</option>
        <option value="eee">Electrical and Electronics Engineering</option>
        <option value="mech">Mechanical Engineering</option>
        <option value="civil">Civil Engineering</option>
        <option value="it">Information Technology</option>
        <option value="ai">Artificial Intelligence and Data Science</option>
        <option value="bme">Artificial Intelligence and Machine Learning</option>
      </select>
    </div>

    <div className="right-aligned-button-wrapper">
      <button type="submit" className="btn join-society-button">Join Society</button>
    </div>
  </form>
</div>

<footer style={{
  background: '#00000000',
  color: 'rgb(0, 0, 0)',
  textAlign: 'center',
  padding: '25px 10px',
  marginTop: '40px',
  fontFamily: 'Arial, sans-serif'
}}>
    
    <p style={{margin: 0, fontSize: '14px'}}>
        © 2025 IEEE COMSOC KEC. All Rights Reserved
    </p>

    <p style={{margin: '5px 0 0', fontSize: '18px', fontWeight: 600}}>
        Made with <span style={{color: '#ff4444'}}>❤️</span> By Barath MD, Dharshini S, Adhilakshmi S & Guna Chandru
    </p>

</footer>
</div>
  )
}

export default App
