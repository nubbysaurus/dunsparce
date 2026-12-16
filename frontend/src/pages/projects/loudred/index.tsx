import Link from "next/link";
import styles from "@/styles/Home.module.css";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

// TODO(nubby): Add this in dedicated layout.
import Banner from "@/components/Banner";

export default function Home() {
  var bassAmpDesc = "Bass amp and DJ controller mods for better performances.";
  //const dateTime = new Date();
  const dateTimeStr = "_";  // TODO
  return (
    <div className={styles.body}>
      <Banner pageName="Projects: loudred" />
      <main>
        <h1 className={styles.title}>
          Problem Statement
        </h1>
        <h4 className={styles.subtitle}>by Jake Lee; edited {dateTimeStr}.</h4>

        <p className={styles.description}>
          Since both DJing and engineering are fun, I am always thinking about cool ways to combine the two.
          A while back, I started to play with DJing using the Mixxx software framework.
    Unlike most other DJ software, Mixxx is open-source and runs on Linux, so it presents a great opportunity for customizing my interactions with music as a DJ.
    I purchased a Vestax VCI-400 DJ controller similarly due to its customizability (and compatibility off the shelf with Mixxx) and got playing.
        </p>
        <p className={styles.description}>
          Through the endless fun of playing with these tools, however, I have both encountered bugs and thought of features which I would like to ammend or add (resp).
        </p>
        <p className={styles.description}>
          These are as follows:
        </p>
        <ul className={styles.list}>
          <li className={styles.listitem}>Add tamper to stereo channel on amplifier.</li>
          <li className={styles.listitem}>Remove occasional distortion in controller.</li>
          <li className={styles.listitem}>Modify hardware interface for ease of use.</li>
          <li className={styles.listitem}>Add smart track recommendations to Mixxx interface.</li>
        </ul>
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

