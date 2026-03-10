import "./Services.css";
import ServiceCard from "../ServiceCard/ServiceCard.jsx";

function Services() {
  return (
    <section id="paslaugos" className="services">
      <h2>Paslaugos</h2>
      <p className="services__subtitle">Bloko antraštė</p>

      <div className="services__grid">
        <ServiceCard
          title="Paslauga 1"
          text="Trumpas pirmos paslaugos aprašymas."
        />
        <ServiceCard
          title="Paslauga 2"
          text="Trumpas antros paslaugos aprašymas."
        />
        <ServiceCard
          title="Paslauga 3"
          text="Trumpas trečios paslaugos aprašymas."
        />
      </div>
    </section>
  );
}

export default Services;
