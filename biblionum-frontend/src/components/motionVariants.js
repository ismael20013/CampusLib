export const conteneurCascade = {
  animate: { transition: { staggerChildren: 0.06 } },
};

export const itemCascade = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export const conteneurFormulaire = {
  animate: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
};