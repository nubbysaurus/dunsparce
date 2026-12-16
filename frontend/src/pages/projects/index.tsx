import Link from "next/link";
import styles from "@/styles/Home.module.css";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

import Banner from "@/components/Banner";
import GridButton from "@/components/Buttons/GridButton";

export default function Home() {
  var bassAmpDesc = "Bass amp and DJ controller mods for better performances.";
  var siteDesc = "This website!";
  return (
    <div className={styles.body}>
      <Banner pageName="Projects" />
      <main>
        <h1 className={styles.title}>
          List of Projects
        </h1>
        <GridButton
          title="dunsparce"
          description={siteDesc}
        />
        <GridButton
          title="loudred"
          description={bassAmpDesc}
        />

      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

