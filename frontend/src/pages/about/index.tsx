import Link from 'next/link';
import { Suspense, useState } from 'react';
import styles from '../../styles/Home.module.css';
//import greenThumbPDF from "../../public/GreenThumb.pdf";
//import resumePDF from "../../public/Resume.pdf";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "@components/Banner";


function Home() {
  // Begin query for backend info.
  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          Jake ("nubby") Lee
        </h1>
        <p className={styles.description}>
          GitHub: <a className={styles.link} href="https://github.com/nubbysaurus">nubbysaurus</a>
        </p>
        <p className={styles.description}>
          LinkedIn: <a className={styles.link} href="https://www.linkedin.com/in/jake-lee-23875162/">Jake (nubby) Lee</a>
        </p>
        <p>
          Thesis: <a className={styles.link} href={"/about/nubby/greenthumb"}>GreenThumb</a>
        </p>
        <div>
          PLACEHOLDER FOR RESUME.
        </div>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

export default Home;
