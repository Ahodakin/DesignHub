// import React, { useEffect } from "react";
import "./Accueil.scss";
import { FaLocationDot } from "react-icons/fa6";
import { Images } from "../../assets/autres/data";
// import { motion, useMotionValue, useTransform, animate} from "frame-motion"; 



const Accueil = () => {

    // const constA =  useMotionValue(0)
    // const constB =  useMotionValue(0)
    // const constC =  useMotionValue(0)

    // const roundedA = useTransform(constA, Math.round)
    // const roundedB = useTransform(constB, Math.round)
    // const roundedC = useTransform(constC, Math.round)

    // useEffect{() => {

    //     const animationA = animate(constA, 9000, (duration:10))
    //     const animationB = animate(constB, 3150, (duration:10))
    //     const animationC = animate(constC, 421, (duration:10))

    //     return animationA.stop, animationB.stop, animationC.stop;
    // }, []};
    


  return (
    <div className="accueil-grid">
      <div className="info">
        <h1>Trouvez la maison de vos rêves</h1>
        <p>Explorez nos résidences exclusives et simplifiez votre recherche de logement idéal.</p>

        <div className="conteneur-recherche">
          <input type="text"/>
          <FaLocationDot className="icon" />
          <span className="btn">Chercher</span>
        </div>

        <div className="achievements">
          <div className="item">
            <h3><span>+</span><strong>120</strong></h3>
            <span>Projets d'architecture</span>
          </div>

          <div className="item">
            <h3><span>+</span><strong>80</strong></h3>
            <span>Résidences conçues</span>
          </div>

          <div className="item">
            <h3><span>+</span><strong>50</strong></h3>
            <span>Architectes partenaires</span>
          </div>
        </div>
      </div>

      <div className="conteneur-image">
        <img src={Images.home1} alt="Résidence moderne" />
      </div>
    </div>
  );
};

export default Accueil;