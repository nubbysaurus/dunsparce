import Link from 'next/link';
import { Suspense, useState } from 'react';
import styles from '@/styles/Home.module.css';

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "@/components/Banner";


/**
 * Home()
 *
 * TODO:  Better integrate PDF viewers.
 */
function Home() {
  // Begin query for backend info.
  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          Jake "nubby" Lee
        </h1>
        <p className={styles.description}>
          GitHub: <a className={styles.link} href="https://github.com/nubbysaurus">nubbysaurus</a>
        </p>
        <p className={styles.description}>
          LinkedIn: <a className={styles.link} href="https://www.linkedin.com/in/jake-lee-23875162/">Jake (nubby) Lee</a>
        </p>
        <p className={styles.description}>
          Thesis: <a className={styles.link} href="/assets/thesis-greenthumb.pdf">GreenThumb</a>
        </p>
        <p className={styles.description}>
          Experience: <a className={styles.link} href="/assets/cv-jakelee.pdf">Jake's CV</a>
        </p>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

export default Home;
