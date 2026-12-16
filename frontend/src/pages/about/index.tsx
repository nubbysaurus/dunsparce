import Link from "next/link";
import { Suspense, useState } from "react";
import styles from "@/styles/Home.module.css";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "@/components/Banner";


function Home() {
  // Begin query for backend info.
  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          Members List
        </h1>
        <ul>
          <li>
            <p className={styles.description}>
              <a className={styles.link} href="./about/nubby">Jake "nubby" Lee</a>
            </p>
          </li>
        </ul>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

export default Home;
