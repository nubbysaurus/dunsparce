import Link from 'next/link';
import Image from 'next/image';
import { Suspense, useState } from 'react';
import styles from '@styles/Home.module.css';

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

//import greenThumbPDF from "../../public/GreenThumb.pdf";
//import resumePDF from "../../public/Resume.pdf";
import Banner from "@components/Banner";

//import greenThumbPDF from "@public/assets/GreenThumb.pdf";


//<iframe src={greenThumbPDF} target="_blank" width="100%" height = "100%" />
function GreenThumb() {
  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          GreenThumb: Sensing Soil Compaction Using Legged Robotic Proprioception
        </h1>
        <iframe src="/assets/thesis-greenthumb.pdf" width="100%" height="100%" />
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

export default GreenThumb;
