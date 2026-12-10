import { useEffect, useState } from "react";

export default function CompteurAnime({ valeur = 0, suffixe = "", duree = 1200 }) {
  const [compteur, setCompteur] = useState(0);

  useEffect(() => {
    let animationFrame;
    const depart = 0;
    const arrivee = Number(valeur) || 0;
    const debut = performance.now();

    const boucler = (timestamp) => {
      const tempsEcoule = timestamp - debut;
      const progress = Math.min(tempsEcoule / duree, 1);
      const eased = 1 - (1 - progress) ** 3;

      setCompteur(Math.round(depart + (arrivee - depart) * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(boucler);
      }
    };

    animationFrame = requestAnimationFrame(boucler);

    return () => cancelAnimationFrame(animationFrame);
  }, [valeur, duree]);

  return <span>{compteur}{suffixe}</span>;
}
