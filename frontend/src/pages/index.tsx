import Link from 'next/link';
import styles from '@/styles/Home.module.css';

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

// TODO(nubby): Add this in dedicated layout.
import Banner from "@/components/Banner";
import GridButton from "@/components/Buttons/GridButton";


export default function Home() {
  var bassAmpDesc = "Bass amp and DJ controller mods for better performances.";
  var siteDesc = "This website!";
  return (
    <div className={styles.body}>
      <Banner pageName="Home" />
      <main>
        <h1 className={styles.title}>
          About Us
        </h1>

        <p className={styles.description}>
          Welcome to Sagebrush!
          Started by Jake Lee in late 2026, this group (currently of one) develops open-source art through engineering.
          It is our hope that our projects will help to heal the world.
        </p>
        <p className={styles.description}>
          Also, we sell coffee.
        </p>
        <p className={styles.description}>
          For more information on Jake's background and experience, visit <a className={styles.link} href="/members/nubby">this link</a>.
        </p>

        <h1 className={styles.title}>
          Projects
        </h1>
        <Box className={styles.grid}>
          <GridButton
            title="dunsparce"
            description={siteDesc}
          />
          <GridButton
            title="loudred"
            description={bassAmpDesc}
          />
        </Box>

      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

