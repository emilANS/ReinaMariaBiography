"use client";

import { motion } from "motion/react";
import { useState } from "react";

export default function BookAndPaper(props: { bookCover: string | Blob | undefined; paperTexture: string | Blob | undefined; }) {
  const [isViewed, setIsViewed] = useState<boolean>(false);

  return (
    <motion.div
      id="book-and-paper"
      onHoverStart={() => setIsViewed(true)}
      onHoverEnd={() => setIsViewed(false)}
      onClick={() => isViewed === false ? setIsViewed(true) : setIsViewed(false)}
    >
      <motion.div
        animate={{boxShadow: isViewed ? " -40px 20px 15px rgba(0, 0, 0, 0.216)" : " -15px 20px 15px rgba(0, 0, 0, 0.216)"}}
        transition={{duration: 0.7}}
        id="book-shadow"
      ></motion.div>

      <motion.img
        id="book"
        src={props.bookCover}
        animate={{
          x: isViewed ? -120 : 0,
          y: isViewed ? -3 : 0,
          scaleX: isViewed ? 0.2 : 1,
          scaleY: isViewed ? 0.99 : 1,
          boxShadow: isViewed
            ? "200px 0px 15px -10px rgba(0, 0, 0, 0.216)"
            : "none",
        }}
        transition={{ ease: "easeOut", duration: 0.6 }}
      ></motion.img>

      {isViewed && (
        <motion.img
          src={"/paperSide.png"}
          initial={{
            zIndex: "0",
            rotate: 90,
            height: 390,
            scaleX: 0.5,
            position: "relative",
            left: 80,
            opacity: 0,
            top: 5,
          }}
          animate={{ left: -90, scaleX: 0.3, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        ></motion.img>
      )}

      <motion.img
        animate={{}}
        transition={{ ease: "easeOut", duration: 0.6 }}
        id="inside-book-paper"
        src={props.paperTexture}
      ></motion.img>
    </motion.div>
  );
}
