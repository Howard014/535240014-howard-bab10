'use client';
import Navbar from '@/component/navbar';
import HeroSection from '@/component/herosection';
import WorkSection from '@/component/worksection';
import ServiceSection from '@/component/servicesection';
import ContactSection from '@/component/contactsection';
import Footer from '@/component/footer'; // Import komponen Footer

import 'bootstrap/dist/css/bootstrap.min.css'; // Import CSS Bootstrap
import { Container, Button, Row, Col } from "react-bootstrap";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar />

      <HeroSection />

      {/* About Us Section */}
      <Container className="my-5">
        <Row className="my-4">
          <Col md={6} className="align-self-center mb-3">
            <h2>About Us</h2>
            <h6>What We Do?</h6>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat,
              ipsam culpa. Commodi aspernatur temporibus placeat libero fugit at
              sequi consequuntur.
            </p>
            <Button variant="info">Learn More</Button>
          </Col>
          <Col md={6}>
            <Image src="/images/about.jpg" alt="About Us" width={500} height={500} />
          </Col>
        </Row>
      </Container>
      {/* End About Us Section */}

      {/* Work Section */}
      <section className="bg-dark text-white py-5">
        <WorkSection />
      </section>
      {/* End Work Section */}

      {/* Service Section */}
      <ServiceSection />
      {/* End Service Section */}

      {/* Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>
      {/* End Contact Section */}

      {/* Footer */}
      <Footer />
      {/* End Footer */}
    </div>
  );
}