import Link from "next/link";
import styles from "@/styles/Home.module.css";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "@/components/Banner";

export default function Home() {
  //const dateTime = new Date();
  const dateTimeStr = "_"; // TODO
  return (
    <div className={styles.body}>
      <Banner pageName="Projects: dunsparce" />
      <main>
        <h1 className={styles.title}>
          Problem Statement
        </h1>
        <h4 className={styles.subtitle}>by Jake Lee; edited {dateTimeStr}.</h4>

        <p className={styles.description}>
          Building a website is easy these days using any number of free or affordable tools, but resulting websites are often brittle and lack customizability.
    On top of this, I wanted to expand my abilities as a site administrator, as well as build a home for all of my projects.
        </p>
        <p className={styles.description}>
          Enter this website: a hub within which I can present work I am proud of, post/advocate for causes I care about, a marketplace where I can sell things, a virtual playground, and a portal for other interested minds to get into contact with me.
        </p>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

