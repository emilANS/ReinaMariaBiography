"use client";

import "./book.css";
import "./abuela.css";
import "./background.css";
import "./text.css";

import { motion } from "motion/react";
import BookAndPaper from "./BookAndPaper";

export default function Home() {
  return (
    <div style={{ margin: 0, padding: 0, width: "100%" }}>
      <motion.div
        id="background"
        transition={{ duration: 2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      ></motion.div>

      <div id="book-showcase">
        <div id="photo-abuela-div">
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            src={"/fotoAbuela1.jpg"}
            id="photo-abuela"
          ></motion.img>

          <motion.h1
            initial={{ opacity: 0, top: 50 }}
            animate={{ opacity: 1, top: -470 }}
            transition={{ duration: 1.5 }}
            id="reina-maria-title"
          >
            Reina Maria Rodríguez
          </motion.h1>

          <motion.div
            transition={{ duration: 1 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            id="about-author-div"
          >
            <motion.div id="manuscript-background"></motion.div>

            <div id="about-author-sub-div">
              <h1>About The Author</h1>

              <h2 id="info-about-reina-text">
                Reina Maria Rodriguez, Author of Several{" "}
                <u id="underlined-text">Award Winnings Books</u>
              </h2>

              <motion.h2
                id="info-about-reina-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                Winner of the Pablo Neruda Prize (2014)
              </motion.h2>

              <motion.h2
                id="info-about-reina-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.0 }}
              >
                Also Winner of the Cuban National Literature Prize (2013)
              </motion.h2>

              <br></br>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.5 }}
                id="underlined-text-rect"
              >
                In his House in La Havana,{" "}
              </motion.h2>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2.0 }}
                id="description-reina"
              >
                She made several influential books that reflects the cuban
                lifestyle, and the truth of our lives as humans. Books like, El
                Piano (2016), Bosque Negro (2005), Variedades de Galeano (2008),
                Handwritten by the great poetize Reina Maria.
              </motion.h2>
            </div>
          </motion.div>

          <div id="reina-repertoire-div">
              {/*             <motion.img
              id="text-set-1"
              transition={{ duration: 1.0 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              src={"/textSet.png"}
            ></motion.img>
            */}
            <motion.h1
              transition={{ duration: 1 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              id="reina-maria-repertoire"
            >
              Reina Maria Repertoire
            </motion.h1>
          </div>
        </div>

        <motion.div id="background-2-books"></motion.div>

        <BookAndPaper
          bookCover={"/poemasNavidad.jpeg"}
          paperTexture={"/paperTexture1.png"}
        ></BookAndPaper>
        <BookAndPaper
          bookCover={"/elPiano.jpg"}
          paperTexture={"/paperTexture2.png"}
        ></BookAndPaper>
        <BookAndPaper
          bookCover={"/bosqueNegro.jpg"}
          paperTexture={"/paperTexture3.png"}
        ></BookAndPaper>
        
        <motion.h4
          id="credits"
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          Made with Love by his Grandson Emil Aneiros Santos
        </motion.h4>
      </div>
    </div>
  );
}
